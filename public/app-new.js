// API Base URL
const API_BASE = window.location.origin;

// DOM Elements - Support both old and new IDs
const medicationsList = document.getElementById('medications-list');
const chatMessages = document.getElementById('chat-messages-new') || document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input-new') || document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn-new') || document.getElementById('send-btn');
const generateReportBtn = document.getElementById('generate-report-btn-new') || document.getElementById('generate-report-btn');
const reportStatus = document.getElementById('report-status-new') || document.getElementById('report-status');
const voiceBtn = document.getElementById('voice-btn-new') || document.getElementById('voice-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadMedications();
    loadNextMedication();
    setupEventListeners();
    updateMedicationCount();
    
    // Set interval to check for next medication every minute
    setInterval(loadNextMedication, 60000);
});

// Event Listeners
function setupEventListeners() {
    if (sendBtn && chatInput) {
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateReport);
    }

    if (voiceBtn) {
        voiceBtn.addEventListener('click', toggleVoiceMode);
    }
}

// Load and display medications
async function loadMedications() {
    if (!medicationsList) return;
    
    medicationsList.innerHTML = '<div class="loading">⏳ Loading medications...</div>';
    
    try {
        const response = await fetch(`${API_BASE}/api/medications?userId=user-123`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayMedications(data.medications);
        updateMedicationCount(data.medications?.length || 0);
    } catch (error) {
        console.error('Error loading medications:', error);
        medicationsList.innerHTML = '<div class="error-new"> Failed to load medications. Please try again.</div>';
    }
}

function displayMedications(medications) {
    if (!medications || medications.length === 0) {
        medicationsList.innerHTML = '<div class="loading">No medications found</div>';
        return;
    }

    medicationsList.innerHTML = medications.map(med => `
        <div class="medication-card-new">
            <h3 class="medication-title">${med.name}</h3>
            <div class="medication-info">
                <p><strong>Dosage:</strong> ${med.dosage}</p>
                <p><strong>Frequency:</strong> ${med.frequency}</p>
                <p><strong>Next Dose:</strong> ${med.nextDose}</p>
                <p><strong>Instructions:</strong> ${med.instructions}</p>
            </div>
        </div>
    `).join('');
}

function updateMedicationCount(count) {
    const countBadge = document.getElementById('medication-count');
    if (countBadge) {
        countBadge.textContent = `${count} Medications`;
    }
}

// Load next medication reminder
async function loadNextMedication() {
    try {
        const response = await fetch(`${API_BASE}/api/next-medication?userId=user-123`);
        const data = await response.json();
        
        const reminderSection = document.getElementById('reminder-section');
        const reminderInfo = document.getElementById('next-medication-info-new');
        
        if (!reminderSection || !reminderInfo) return;
        
        if (data.nextDose) {
            const { medication, minutesUntil, nextTime } = data.nextDose;
            const hours = Math.floor(minutesUntil / 60);
            const minutes = minutesUntil % 60;
            
            reminderInfo.innerHTML = `
                <h3>${medication.name}</h3>
                <p><strong>Dosage:</strong> ${medication.dosage}</p>
                <p><strong>Next at:</strong> ${nextTime}</p>
                <p><strong>Time remaining:</strong> ${hours}h ${minutes}m</p>
            `;
            reminderSection.style.display = 'block';
        } else {
            reminderSection.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading next medication:', error);
    }
}

// Send chat message
async function sendMessage() {
    if (!chatInput || !sendBtn) return;
    
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    chatInput.value = '';
    
    sendBtn.disabled = true;
    sendBtn.innerHTML = '';
    
    showTypingIndicator();

    try {
        const response = await fetch(`${API_BASE}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        hideTypingIndicator();
        addMessage(data.message, 'assistant');
        
        sendBtn.disabled = false;
        sendBtn.innerHTML = 'Send';
    } catch (error) {
        console.error('Chat error:', error);
        hideTypingIndicator();
        
        let errorMsg = 'Unable to process request. Please try again.';
        
        addMessage(errorMsg, 'assistant');
        
        sendBtn.disabled = false;
        sendBtn.innerHTML = 'Send';
    }
}

function addMessage(text, sender) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-new ${sender}`;
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(10px)';
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.transition = 'all 0.3s ease';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }, 10);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    if (!chatMessages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'message-new assistant typing';
    typingDiv.innerHTML = '<span class="typing-dots"><span></span><span></span><span></span></span>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingDiv = document.getElementById('typing-indicator');
    if (typingDiv) {
        typingDiv.remove();
    }
}

// Generate and send doctor's report
async function generateReport() {
    if (!generateReportBtn || !reportStatus) return;
    
    reportStatus.className = '';
    reportStatus.innerHTML = '⏳ Generating report... Please wait.';
    reportStatus.style.display = 'block';
    generateReportBtn.disabled = true;
    generateReportBtn.innerHTML = '⏳ Generating...';
    generateReportBtn.style.animation = 'pulse 1.5s infinite';

    try {
        const response = await fetch(`${API_BASE}/api/generate-report`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({})
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            reportStatus.className = 'success';
            
            if (data.freeMode) {
                reportStatus.innerHTML = `
                     <strong>Report Generated (Free Mode)</strong><br>
                    Your health report has been generated successfully!<br>
                    <small>Email feature disabled in free mode. Check server console for report.</small>
                `;
                console.log(' Generated Report:\n', data.report);
            } else {
                reportStatus.innerHTML = `
                     <strong>Report Generated Successfully!</strong><br>
                    Your health report has been sent to your doctor.<br>
                    <small>Message ID: ${data.email?.messageId || 'N/A'}</small>
                `;
            }
            
            generateReportBtn.style.background = '#2ecc71';
            generateReportBtn.innerHTML = ' Generated!';
            
            setTimeout(() => {
                generateReportBtn.style.background = '';
                generateReportBtn.innerHTML = ' Generate Report';
            }, 3000);
        } else {
            reportStatus.className = 'error';
            reportStatus.textContent = 'Failed to generate report: ' + (data.error || 'Unknown error');
            generateReportBtn.innerHTML = ' Try Again';
        }
    } catch (error) {
        console.error('Report generation error:', error);
        reportStatus.className = 'error';
        
        if (error.message.includes('429') || error.message.includes('quota')) {
            reportStatus.innerHTML = ' OpenAI quota exceeded. Please check your billing.';
        } else if (error.message.includes('404')) {
            reportStatus.innerHTML = ' Model not found. Using fallback model.';
        } else {
            reportStatus.innerHTML = ' Failed to generate report. Please check your server logs.';
        }
        
        generateReportBtn.innerHTML = ' Error - Click to Retry';
    } finally {
        if (generateReportBtn) {
            generateReportBtn.disabled = false;
            generateReportBtn.style.animation = '';
        }
    }
}

// Voice mode
let isVoiceMode = false;
let mediaRecorder = null;
let audioChunks = [];
let recognition = null;

function toggleVoiceMode() {
    if (!voiceBtn) return;
    
    if (!isVoiceMode) {
        startVoiceRecording();
    } else {
        stopVoiceRecording();
    }
}

function startVoiceRecording() {
    isVoiceMode = true;
    voiceBtn.innerHTML = '🔴 Stop Recording';
    voiceBtn.classList.add('recording');
    
    // Try to use Web Speech API for live transcription
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        
        recognition.onstart = () => {
            console.log('🎤 Voice recognition started');
            addMessage('Listening... Speak now.', 'assistant');
        };
        
        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                } else {
                    interimTranscript += transcript;
                }
            }
            
            if (finalTranscript) {
                console.log('Final transcript:', finalTranscript);
                addMessage(finalTranscript.trim(), 'user');
                sendVoiceMessage(finalTranscript.trim());
            }
        };
        
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            addMessage('Error: ' + event.error, 'assistant');
        };
        
        recognition.onend = () => {
            console.log('🎤 Voice recognition ended');
            if (isVoiceMode) {
                // Restart recognition if still in voice mode
                setTimeout(() => {
                    if (isVoiceMode && recognition) {
                        recognition.start();
                    }
                }, 100);
            }
        };
        
        recognition.start();
    } else {
        // Fallback: use microphone access
        addMessage('🎤 Browser voice recognition not supported. Please type your message.', 'assistant');
        stopVoiceRecording();
    }
}

function stopVoiceRecording() {
    isVoiceMode = false;
    voiceBtn.innerHTML = '🎤 Voice Chat';
    voiceBtn.classList.remove('recording');
    
    if (recognition) {
        recognition.stop();
        recognition = null;
    }
    
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
    }
}

async function sendVoiceMessage(text) {
    if (!text || !text.trim()) return;
    
    // Add user message
    // (already added in recognition.onresult)
    
    // Send to chat
    try {
        const response = await fetch(`${API_BASE}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: text })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Add response
        addMessage(data.message, 'assistant');
    } catch (error) {
        console.error('Chat error:', error);
        addMessage('⚠️ Unable to process voice request. Please try again.', 'assistant');
    }
}

