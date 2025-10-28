import cron from 'node-cron';
import { getUserMedications } from '../config/database.js';

let notifications = [];
let activeNotifications = new Set();

// Initialize medication scheduler to check for upcoming doses
export function initializeMedicationScheduler() {
    console.log('⏰ Initializing medication scheduler...');

    // Check every minute for medication times
    cron.schedule('* * * * *', () => {
        checkMedicationTimes();
    });

    // Also check on the minute for exact times
    const times = ['08:00', '09:00', '20:00'];
    times.forEach(time => {
        const [hour, minute] = time.split(':');
        cron.schedule(`${minute} ${hour} * * *`, () => {
            notifyMedicationTime(time);
        });
    });
}

function checkMedicationTimes() {
    const userId = 'user-123'; // In production, loop through all active users
    const medications = getUserMedications(userId);

    if (!medications) return;

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    medications.forEach(medication => {
        const timings = medication.timing.split(',');
        
        timings.forEach(timing => {
            if (currentTime === timing) {
                const notificationKey = `${userId}-${medication.id}-${timing}`;
                
                if (!activeNotifications.has(notificationKey)) {
                    activeNotifications.add(notificationKey);
                    
                    notifications.push({
                        userId,
                        medication,
                        time: timing,
                        timestamp: new Date(),
                        acknowledged: false
                    });

                    console.log(`🔔 Medication reminder: ${medication.name} at ${timing}`);
                }
            }
        });
    });
}

function notifyMedicationTime(time) {
    console.log(`🔔 Medication time: ${time}`);
}

export function getUpcomingNotifications() {
    return notifications.filter(n => !n.acknowledged);
}

export function acknowledgeNotification(userId, medicationId) {
    const index = notifications.findIndex(
        n => n.userId === userId && 
             n.medication.id === medicationId && 
             !n.acknowledged
    );
    
    if (index >= 0) {
        notifications[index].acknowledged = true;
        
        // Remove from active notifications
        const timing = notifications[index].time;
        const notificationKey = `${userId}-${medicationId}-${timing}`;
        activeNotifications.delete(notificationKey);
        
        return true;
    }
    return false;
}

export function getNextMedicationDose(userId) {
    const medications = getUserMedications(userId);
    if (!medications || medications.length === 0) return null;

    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    let nextMedication = null;
    let nextTime = null;
    let minDiff = Infinity;

    medications.forEach(medication => {
        const timings = medication.timing.split(',');
        
        timings.forEach(timing => {
            const [hour, minute] = timing.split(':').map(Number);
            const timeInMinutes = hour * 60 + minute;
            
            let diff = timeInMinutes - currentTime;
            // If time has passed today, check next occurrence
            if (diff < 0) {
                diff += 24 * 60;
            }
            
            if (diff < minDiff && diff > 0) {
                minDiff = diff;
                nextTime = timing;
                nextMedication = medication;
            }
        });
    });

    return nextMedication ? {
        medication: nextMedication,
        nextTime: nextTime,
        minutesUntil: minDiff
    } : null;
}





