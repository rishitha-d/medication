import dotenv from 'dotenv';
import { getMedicationData } from '../config/database.js';
import { getUserMedications } from '../config/database.js';

dotenv.config();

// OpenAI is optional - only used if package is installed and API key is set
let openai = null;

async function initOpenAI() {
    // Check if API key is set
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        return false;
    }

    // Try to initialize OpenAI (optional package)
    if (!openai) {
        try {
            // Dynamic import - will fail gracefully if package not installed
            const OpenAI = (await import('openai')).default;
            openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY
            });
            console.log('✅ OpenAI initialized');
            return true;
        } catch (error) {
            // Package not installed or import failed
            return false;
        }
    }
    return true;
}

let conversationHistory = [];
let userId = 'user-123'; // In production, this would come from authentication

export function setupRealtimeWebSocket(wss) {
    wss.on('connection', (ws) => {
        console.log('Realtime API WebSocket connected');

        ws.on('message', async (message) => {
            try {
                const data = JSON.parse(message);
                console.log('Received:', data.type);

                if (data.type === 'session.update') {
                    const { session } = data;
                    console.log('Session status:', session?.status);
                }

                if (data.type === 'conversation.item.create') {
                    // Store conversation for report generation
                    conversationHistory.push({
                        role: 'user',
                        message: data.item?.transcript || data.item?.content?.[0]?.transcript || ''
                    });
                }

                if (data.type === 'response.text.delta') {
                    // Handle text responses
                }

                // Echo message back to client
                ws.send(message);
            } catch (error) {
                console.error('WebSocket error:', error);
            }
        });

        ws.on('close', () => {
            console.log('Realtime API WebSocket disconnected');
        });

        // Send initial session configuration
        ws.send(JSON.stringify({
            type: 'session.update',
            session: {
                modalities: ['text', 'audio'],
                instructions: getSystemInstructions(),
                voice: 'alloy',
                input_audio_format: 'pcm16',
                output_audio_format: 'pcm16'
            }
        }));
    });
}

function getSystemInstructions() {
    const medicationData = getMedicationData();
    const userMedications = getUserMedications(userId);

    return `You are a caring medication assistant for elderly patients in Singapore. You help them with:
1. Taking medications on time
2. Understanding dosages and instructions
3. Food requirements for medications
4. Potential side effects
5. General medication questions

Current patient medications: ${JSON.stringify(userMedications)}

Medication database: ${JSON.stringify(medicationData.medicationDatabase)}

Guidelines:
- Be clear, simple, and reassuring in your responses
- Use Singapore English when appropriate
- Remind users if they haven't taken their medication
- Alert immediately if they report severe side effects
- Keep responses concise for elderly users
- Ask follow-up questions to ensure they understand

When the user reports side effects, note them for the doctor's report.`;
}

// Chat with GPT-4o for text-based queries
export async function chatWithAssistant(message) {
    if (!(await initOpenAI())) {
        throw new Error('OpenAI not available');
    }

    const medicationData = getMedicationData();
    const userMedications = getUserMedications(userId);

    const systemPrompt = getSystemInstructions();

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: systemPrompt },
                ...conversationHistory,
                { role: 'user', content: message }
            ],
            temperature: 0.7,
            max_tokens: 500
        });

        const response = completion.choices[0].message.content;
        
        // Store in conversation history
        conversationHistory.push(
            { role: 'user', content: message },
            { role: 'assistant', content: response }
        );

        return { message: response };
    } catch (error) {
        console.error('Chat error:', error);
        throw error;
    }
}

// Generate doctor's report using gpt-4o (o1-preview not available)
export async function generateDoctorReport() {
    const template = `
# Patient Health Report - ${new Date().toLocaleDateString()}

## Conversation Summary
[Insert conversation transcript here]

## Patient Medications
[Insert medication list here]

## Urgent Warnings
- None reported

## Notable Side Effects
- To be determined from conversation

## General Health Summary
- Medication adherence status
- Questions raised by patient
- Recommendations for healthcare provider

## Action Items
- Follow-up recommendations
`;

    if (!(await initOpenAI())) {
        throw new Error('OpenAI not available');
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                {
                    role: 'system',
                    content: 'You are a medical assistant generating a health report for a doctor. Analyze the conversation transcript and patient medication data to create a detailed, actionable report.'
                },
                {
                    role: 'user',
                    content: `Generate a comprehensive doctor's report using this template:

${template}

Conversation History:
${JSON.stringify(conversationHistory, null, 2)}

Generate a detailed, structured report highlighting:
1. Medication adherence status based on the conversation
2. Any side effects or concerns reported by the patient
3. Important questions the patient asked
4. Urgent warnings for the doctor (if any)
5. Actionable recommendations for follow-up care

Make the report professional, clear, and actionable for healthcare providers.`
                }
            ],
            temperature: 0.3,
            max_tokens: 2000
        });

        const report = completion.choices[0].message.content;
        return report;
    } catch (error) {
        console.error('Report generation error:', error);
        throw error;
    }
}

export function getConversationHistory() {
    return conversationHistory;
}

export function clearConversationHistory() {
    conversationHistory = [];
}

