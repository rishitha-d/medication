import dotenv from 'dotenv';
dotenv.config();

import { chatWithAssistant, generateDoctorReport } from '../services/openai-service.js';
import { chatWithAssistantMock, generateDoctorReportMock } from '../services/mock-ai-service.js';
import { getUserMedications, getMedicationData } from '../config/database.js';
import { getNextMedicationDose, acknowledgeNotification } from '../services/medication-service.js';
import { sendDoctorReport, validateEmailConfig } from '../services/email-service.js';

export function setupChatbotRoutes(app, USE_FREE_MODE = true) {
    // Chat endpoint
    app.post('/api/chat', async (req, res) => {
        try {
            const { message } = req.body;
            
            if (!message) {
                return res.status(400).json({ error: 'Message is required' });
            }

            // Priority in FREE mode: Mock (always works immediately)
            // Later upgrade: Local AI when ready, OpenAI if configured
            let response;
            
            if (USE_FREE_MODE) {
                // Always use mock in free mode - reliable and fast
                console.log('🆓 Using mock responses');
                response = await chatWithAssistantMock(message);
            } else {
                // Use OpenAI if API key is configured
                console.log('🌐 Using OpenAI API');
                try {
                    response = await chatWithAssistant(message);
                } catch (error) {
                    console.error('OpenAI failed, using mock:', error.message);
                    response = await chatWithAssistantMock(message);
                }
            }
            
            res.json(response);
        } catch (error) {
            console.error('Chat error:', error);
            res.status(500).json({ error: 'Failed to process chat message' });
        }
    });

    // Get medications for user
    app.get('/api/medications', (req, res) => {
        const userId = req.query.userId || 'user-123';
        const medications = getUserMedications(userId);
        res.json({ medications });
    });

    // Get next medication dose
    app.get('/api/next-medication', (req, res) => {
        const userId = req.query.userId || 'user-123';
        const nextDose = getNextMedicationDose(userId);
        res.json({ nextDose });
    });

    // Acknowledge medication taken
    app.post('/api/acknowledge', (req, res) => {
        const { userId, medicationId } = req.body;
        const success = acknowledgeNotification(userId || 'user-123', medicationId);
        res.json({ success });
    });

    // Generate and send doctor's report
    app.post('/api/generate-report', async (req, res) => {
        try {
            const { recipientEmail } = req.body;
            const email = recipientEmail || process.env.DOCTOR_EMAIL;

            // In free mode, skip email validation
            if (!USE_FREE_MODE) {
                // Validate email configuration
                if (!validateEmailConfig()) {
                    return res.status(400).json({ 
                        error: 'Email not configured. Please set SMTP_USER, SMTP_PASS, and DOCTOR_EMAIL in .env' 
                    });
                }
            }

            // Generate report (mock in free mode)
            const report = USE_FREE_MODE 
                ? await generateDoctorReportMock()
                : await generateDoctorReport();

            let emailResult = null;
            
            // Only send email if not in free mode
            if (!USE_FREE_MODE && validateEmailConfig()) {
                emailResult = await sendDoctorReport(email, report);
            } else {
                // In free mode, just log the report
                console.log('\n📊 Generated Report (not sent):\n', report);
                emailResult = { 
                    messageId: 'mock-report-' + Date.now(),
                    note: 'Running in free mode - report not sent via email'
                };
            }

            res.json({ 
                success: true, 
                message: USE_FREE_MODE 
                    ? 'Report generated successfully! (Free mode - not sent via email)' 
                    : 'Report generated and sent successfully',
                report: report,
                email: emailResult,
                freeMode: USE_FREE_MODE
            });
        } catch (error) {
            console.error('Report generation error:', error);
            res.status(500).json({ error: 'Failed to generate or send report' });
        }
    });

    // Get medication database info (for context)
    app.get('/api/medication-info', (req, res) => {
        const info = getMedicationData();
        res.json(info);
    });
}

