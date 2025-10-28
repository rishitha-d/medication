import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

export async function sendDoctorReport(recipientEmail, report, patientName = 'Patient') {
    const mailOptions = {
        from: process.env.SMTP_USER,
        to: recipientEmail,
        subject: `Health Report - ${patientName} - ${new Date().toLocaleDateString()}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
                <h2 style="color: #2c3e50;">Patient Health Report</h2>
                <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Patient:</strong> ${patientName}</p>
                <hr>
                <div style="white-space: pre-wrap; background-color: #f8f9fa; padding: 20px; border-radius: 5px;">
${report}
                </div>
            </div>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`📧 Report sent to ${recipientEmail}: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Email error:', error);
        throw error;
    }
}

export function validateEmailConfig() {
    const required = ['SMTP_USER', 'SMTP_PASS', 'DOCTOR_EMAIL'];
    const missing = required.filter(key => !process.env[key]);
    
    if (missing.length > 0) {
        console.warn(`⚠️  Missing email configuration: ${missing.join(', ')}`);
        console.warn('📝 Please set these in your .env file');
        return false;
    }
    return true;
}





