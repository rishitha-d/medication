# Medication Adherence Chatbot

An AI-powered chatbot to help elderly patients in Singapore with medication adherence. Built using OpenAI's technologies including o1-preview, GPT-4o, and Realtime API.

## Features

- 🔔 Medication reminders and notifications
- 💬 Interactive voice-enabled chatbot
- 📝 Answers questions about dosage, food requirements, side effects
- 📊 Generates detailed health reports for doctors
- 📧 Sends reports via email to healthcare providers

## Tech Stack

- **Backend**: Node.js + Express
- **AI**: OpenAI (o1-preview, GPT-4o, Realtime API)
- **Voice**: WebSocket for real-time speech-to-speech
- **Email**: Nodemailer for report delivery

## Setup Instructions

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Copy `.env.template` to `.env` and fill in your credentials:

```bash
# Copy the template
cp .env.template .env

# Edit .env with your credentials
```

Required environment variables:
- `OPENAI_API_KEY`: Your OpenAI API key
- `SMTP_USER`: Email for sending reports
- `SMTP_PASS`: Email app password
- `DOCTOR_EMAIL`: Doctor's email address

### Step 3: Run the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

## Project Structure

```
medication/
├── server.js              # Main Express server
├── config/
│   └── database.js        # Medication database
├── services/
│   ├── openai-service.js  # OpenAI API integrations
│   ├── medication-service.js  # Medication logic
│   ├── notification-service.js  # Notification system
│   └── email-service.js   # Email delivery
├── controllers/
│   └── chatbot-controller.js  # API endpoints
├── public/
│   ├── index.html         # Frontend UI
│   ├── style.css          # Styling
│   └── app.js             # Frontend logic
└── package.json
```

## API Endpoints

- `POST /api/chat` - Chat with the medication assistant
- `GET /api/medications` - Get user's medications
- `POST /api/generate-report` - Generate doctor's report
- `WS /ws/realtime` - WebSocket for Realtime API

## Usage

1. Open the web interface in your browser
2. Click "Start Chat" to begin voice interaction
3. Ask questions about medications
4. Get reminders when it's time to take medicine
5. Generate and send reports to your doctor

## Future Enhancements

- Integration with official health APIs
- Mobile app version
- Integration with wearable devices
- Multi-language support
- Family member notifications





