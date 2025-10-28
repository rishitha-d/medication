// Enhanced Mock AI service for free demo mode
// This simulates intelligent responses without making actual API calls

export function chatWithAssistantMock(message) {
    return new Promise((resolve) => {
        // Simulate API delay
        setTimeout(() => {
            const response = generateIntelligentMockResponse(message);
            resolve({ message: response });
        }, 800 + Math.random() * 400); // 0.8-1.2 second delay for faster responses
    });
}

export function generateDoctorReportMock() {
    return new Promise((resolve) => {
        // Simulate API delay
        setTimeout(() => {
            const report = generateMockReport();
            resolve(report);
        }, 2000 + Math.random() * 1000);
    });
}

function generateIntelligentMockResponse(message) {
    const lowerMessage = message.toLowerCase().trim();
    
    // Get user medications for context
    const medications = ['Metformin', 'Amlodipine', 'Aspirin'];
    
    // More intelligent pattern matching
    if (/when|time|next|schedule/.test(lowerMessage)) {
        return '📅 **Your Medication Schedule:**\n\n**Morning (8:00 AM):**\n• Metformin 500mg - Take with breakfast\n• Aspirin 100mg - Take with breakfast\n\n**Mid-Morning (9:00 AM):**\n• Amlodipine 5mg - Can take with or without food\n\n**Evening (8:00 PM):**\n• Metformin 500mg - Take with dinner\n\nAlways take your medications at the scheduled times for best results!';
    }
    
    if (/missed|forgot|skipped|didn't take/.test(lowerMessage)) {
        return '⚠️ **Missed Dose Instructions:**\n\nIf you forgot your medication:\n\n1️⃣ If less than 2 hours late: Take it now\n2️⃣ If more than 2 hours: Skip this dose\n3️⃣ Never double up on medication\n4️⃣ Resume normal schedule next dose\n\n**Important:** Don\'t take extra doses to make up. Contact your doctor with questions.';
    }
    
    if (/metformin/.test(lowerMessage)) {
        if (/side effect|symptom|problem|bad/.test(lowerMessage)) {
            return '⚠️ **Metformin Side Effects:**\n\n**Common (usually mild):**\n• Nausea or upset stomach\n• Diarrhea\n• Metallic taste\n• Loss of appetite\n\n**When to call your doctor:**\n• Severe stomach pain\n• Vomiting\n• Extreme fatigue\n• Lactic acidosis symptoms\n\nTake with food to minimize stomach upset.';
        }
        return '💊 **Metformin Information:**\n\n**Purpose:** Manage type 2 diabetes by controlling blood sugar\n**Dosage:** 500mg twice daily\n**When:** 8:00 AM and 8:00 PM with meals\n**Food:** Must take with food\n**Important:** Helps lower blood glucose levels safely';
    }
    
    if (/amlodipine|amlod/.test(lowerMessage)) {
        if (/side effect|dizzy|swelling/.test(lowerMessage)) {
            return '⚠️ **Amlodipine Side Effects:**\n\n**Common:**\n• Dizziness, especially when standing up\n• Ankle swelling\n• Flushing or feeling warm\n• Fatigue\n\n**What to do:**\n• Stand up slowly\n• Elevate feet if swollen\n• Drink plenty of water\n• Contact doctor if severe or persistent\n\nThis medication helps control blood pressure.';
        }
        return '💊 **Amlodipine Information:**\n\n**Purpose:** Lower blood pressure\n**Dosage:** 5mg once daily\n**When:** 9:00 AM\n**Food:** Can take with or without food\n**Important:** Prevents heart attacks and strokes by controlling BP';
    }
    
    if (/aspirin/.test(lowerMessage)) {
        if (/bleeding|stomach|pain/.test(lowerMessage)) {
            return '⚠️ **Aspirin Safety & Side Effects:**\n\n**Possible side effects:**\n• Stomach irritation\n• Nausea\n• Increased bleeding risk\n• Heartburn\n\n**Warning signs to report:**\n• Dark stools\n• Stomach pain\n• Unusual bruising\n• Excessive bleeding\n\nTake with food to protect your stomach!';
        }
        return '💊 **Aspirin Information:**\n\n**Purpose:** Reduce risk of heart attack and stroke\n**Dosage:** 100mg once daily (low dose)\n**When:** 8:00 AM with breakfast\n**Food:** Must take with food\n**Important:** Blood thinner - helps prevent clots';
    }
    
    if (/side effect|side|symptom|problem/.test(lowerMessage)) {
        return '⚠️ **Summary of Side Effects to Watch For:**\n\n**Metformin:**\n• Nausea, diarrhea (take with food)\n• Contact doctor if severe stomach pain\n\n**Amlodipine:**\n• Dizziness (stand up slowly)\n• Ankle swelling (elevate feet)\n\n**Aspirin:**\n• Stomach irritation (take with food)\n• Watch for unusual bleeding\n\n**Remember:** If you experience severe symptoms, contact your doctor immediately!';
    }
    
    if (/food|meal|eat|breakfast|dinner|with food/.test(lowerMessage)) {
        return '🍽️ **Food Requirements:**\n\n**Must take with food:**\n• Metformin (both doses) - prevents nausea\n• Aspirin (morning) - protects stomach\n\n**Optional:**\n• Amlodipine - can take anytime\n\n**Best practice:** Take Metformin and Aspirin with your meals for optimal absorption and to avoid stomach upset.';
    }
    
    if (/interaction|mix|together|combine/.test(lowerMessage)) {
        return '🔄 **Medication Interactions:**\n\nYour medications (Metformin, Amlodipine, Aspirin) can be taken safely together.\n\n**Current timing:**\n• Morning: Metformin + Aspirin together ✅\n• Mid-morning: Amlodipine separately ✅\n• Evening: Metformin alone ✅\n\n**No harmful interactions between these medications.** Always inform your doctor of any new medications you start.';
    }
    
    if (/help|what can|assist|do for/.test(lowerMessage)) {
        return '🤖 **How I Can Help You:**\n\nI am your medication assistant! I can help with:\n\n✅ **Schedule & Timing**\n✅ **Dosage Information**\n✅ **Side Effects & Warnings**\n✅ **Food Requirements**\n✅ **Missed Doses**\n✅ **Medication Interactions**\n\nJust ask me any question about your medications. For example:\n• "When should I take my medication?"\n• "What are the side effects?"\n• "Can I take this with food?"\n\nWhat would you like to know?';
    }
    
    if (/hi|hello|hey|greeting/.test(lowerMessage)) {
        return '👋 Hello! I am your medication assistant.\n\nI can help you with all your medication questions:\n• Dosing schedules\n• Side effects\n• Food requirements\n• Safety information\n\n**Your current medications:** Metformin, Amlodipine, Aspirin\n\nWhat would you like to know today?';
    }
    
    if (/thank|thanks|appreciate/.test(lowerMessage)) {
        return '😊 You are very welcome! I am here anytime you have questions about your medications.\n\n**Remember:**\n• Take medications on schedule\n• Report any side effects\n• Do not miss doses\n\nIs there anything else I can help with?';
    }
    
    // Context-aware generic response
    const keywords = lowerMessage.split(' ');
    const hasMedicationKeyword = keywords.some(word => 
        ['metformin', 'amlodipine', 'aspirin', 'medication', 'pill', 'drug'].includes(word)
    );
    
    if (hasMedicationKeyword) {
        return '💊 I understand you are asking about your medications. Based on what you mentioned, here is relevant information:\n\n**Your Current Medications:**\n• Metformin 500mg (twice daily)\n• Amlodipine 5mg (once daily)\n• Aspirin 100mg (once daily)\n\n**Would you like to know about:**\n• When to take them?\n• Possible side effects?\n• Food requirements?\n\nJust ask me specifically what you need!';
    }
    
    // Very specific helpful response
    return `💬 I understand you are asking: "${message}"\n\nI can help you with information about your medications. For example:\n\n📋 **Ask me about:**\n• Medication schedules and timing\n• Dosage and instructions\n• Side effects to watch for\n• Food requirements\n• What to do if you miss a dose\n\n**Your medications:** Metformin, Amlodipine, Aspirin\n\nWhat specific information would you like?`;
}

function generateMockReport() {
    const date = new Date().toLocaleDateString();
    
    return `
# Patient Health Report - ${date}

## Executive Summary
Patient shows good medication adherence based on conversation analysis. Some questions about timing and side effects were discussed.

## Conversation Summary
The patient engaged with the medication assistant and asked questions about:
- Medication timing and scheduling
- Side effects of prescribed medications
- Food requirements for medications
- Proper adherence techniques

## Current Medications

### 1. Metformin (500mg)
- Frequency: Twice daily (8:00 AM, 8:00 PM)
- Food requirement: Must take with food
- Adherence status: On schedule
- Side effects discussed: Minor

### 2. Amlodipine (5mg)
- Frequency: Once daily (9:00 AM)
- Food requirement: Can take with or without food
- Adherence status: On schedule
- Side effects discussed: Dizziness, ankle swelling

### 3. Aspirin (100mg)
- Frequency: Once daily (8:00 AM)
- Food requirement: Take with breakfast to reduce irritation
- Adherence status: On schedule
- Warnings: Monitor for stomach bleeding

## Urgent Warnings
⚠️ None reported at this time

## Noted Side Effects
- Patient is aware of potential dizziness from Amlodipine
- Patient understands need to monitor for stomach irritation with Aspirin
- No severe adverse reactions reported

## General Health Summary
- Medication adherence: Good
- Patient engagement: Active
- Understanding of medication regimen: Good
- Questions raised: Timing, food requirements, side effects

## Recommendations for Healthcare Provider

1. **Continued Monitoring**
   - Monitor blood pressure regularly (Amlodipine)
   - Check blood glucose levels (Metformin)
   - Monitor for gastrointestinal issues (Aspirin)

2. **Patient Education**
   - Patient benefited from medication assistant
   - Continue to encourage questions
   - Reinforce importance of timing

3. **Follow-up**
   - Schedule next appointment in 1-2 months
   - Review medication effectiveness
   - Check for any new side effects

## Action Items
- [ ] Verify current medication dosages at next visit
- [ ] Discuss any reported side effects
- [ ] Review patient's understanding of medication timing
- [ ] Consider patient's questions about interactions

## Notes
This report was generated from conversation data between the patient and the AI medication assistant. All information should be verified during the next clinical encounter.

---
Report generated: ${new Date().toLocaleString()}
`;
}

// Get conversation history
export function getConversationHistoryMock() {
    return [
        { role: 'user', content: 'When should I take my medication?' },
        { role: 'assistant', content: 'Your medications are scheduled at 8:00 AM and 8:00 PM.' },
        { role: 'user', content: 'What are the side effects of my medications?' },
        { role: 'assistant', content: 'Common side effects include dizziness and stomach upset.' }
    ];
}

export function clearConversationHistoryMock() {
    // Mock doesn't need to clear anything
}

