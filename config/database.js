// Mock medication database
// In production, this would connect to a real database or health API

export const medications = {
    'user-123': [
        {
            id: 'med-1',
            name: 'Metformin',
            dosage: '500mg',
            frequency: 'twice daily',
            timing: '08:00,20:00',
            foodRequirement: 'Take with food',
            sideEffects: 'Nausea, stomach upset',
            nextDose: '08:00',
            instructions: 'Take with breakfast and dinner',
            urgentWarnings: []
        },
        {
            id: 'med-2',
            name: 'Amlodipine',
            dosage: '5mg',
            frequency: 'once daily',
            timing: '09:00',
            foodRequirement: 'Can be taken with or without food',
            sideEffects: 'Dizziness, swelling in ankles',
            nextDose: '09:00',
            instructions: 'Take at the same time each day',
            urgentWarnings: []
        },
        {
            id: 'med-3',
            name: 'Aspirin',
            dosage: '100mg',
            frequency: 'once daily',
            timing: '08:00',
            foodRequirement: 'Take after meals to reduce stomach irritation',
            sideEffects: 'Stomach bleeding, nausea',
            nextDose: '08:00',
            instructions: 'Take with breakfast',
            urgentWarnings: ['Watch for signs of stomach bleeding']
        }
    ]
};

export function getUserMedications(userId) {
    return medications[userId] || [];
}

export function updateMedication(userId, medication) {
    if (!medications[userId]) {
        medications[userId] = [];
    }
    const index = medications[userId].findIndex(m => m.id === medication.id);
    if (index >= 0) {
        medications[userId][index] = medication;
    } else {
        medications[userId].push(medication);
    }
}

export function recordSideEffect(userId, medicationId, sideEffect) {
    const userMeds = medications[userId];
    if (!userMeds) return;
    
    const med = userMeds.find(m => m.id === medicationId);
    if (med) {
        med.urgentWarnings = med.urgentWarnings || [];
        med.urgentWarnings.push(sideEffect);
    }
}

export function getMedicationData() {
    // This would come from a real API or database
    return {
        medicationDatabase: [
            'Metformin: Used for type 2 diabetes. Standard dose: 500-1000mg twice daily. Common side effects: nausea, diarrhea.',
            'Amlodipine: Blood pressure medication. Standard dose: 5-10mg once daily. May cause dizziness or ankle swelling.',
            'Aspirin: Anti-platelet medication. Low dose (75-100mg) for heart protection. Can cause stomach irritation.'
        ]
    };
}





