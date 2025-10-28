import { getUpcomingNotifications, getNextMedicationDose } from './medication-service.js';

export function sendNotification(userId, message) {
    // In production, this would use push notifications, SMS, or in-app notifications
    console.log(`📱 Notification to ${userId}: ${message}`);
    return { success: true, message };
}

export async function notifyAboutMedication() {
    const userId = 'user-123';
    const notifications = getUpcomingNotifications();
    const nextDose = getNextMedicationDose(userId);

    if (notifications.length > 0) {
        const unacknowledged = notifications.filter(n => !n.acknowledged);
        
        if (unacknowledged.length > 0) {
            const notification = unacknowledged[0];
            const message = `It's time to take your ${notification.medication.name} (${notification.medication.dosage}). ${notification.medication.instructions}`;
            return sendNotification(userId, message);
        }
    }

    if (nextDose) {
        const hours = Math.floor(nextDose.minutesUntil / 60);
        const minutes = nextDose.minutesUntil % 60;
        const message = `Next medication: ${nextDose.medication.name} in ${hours}h ${minutes}m`;
        return sendNotification(userId, message);
    }

    return { success: false, message: 'No pending medications' };
}





