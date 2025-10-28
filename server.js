import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import dotenv from 'dotenv';

// Import services and controllers
// Load environment variables first
dotenv.config();

// Import services and controllers after env is loaded
import { initializeMedicationScheduler } from './services/medication-service.js';
import { setupChatbotRoutes } from './controllers/chatbot-controller.js';
import { setupRealtimeWebSocket } from './services/openai-service.js';

// Check if we're in free demo mode
export const USE_FREE_MODE = !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here';

if (USE_FREE_MODE) {
    console.log('💡 Running in FREE DEMO MODE (no API key required)');
    console.log('🆓 Using intelligent mock responses');
    console.log('📝 All features work - no external API calls needed\n');
}

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Routes
setupChatbotRoutes(app, USE_FREE_MODE);

// Initialize medication scheduler
initializeMedicationScheduler();

// Create HTTP server for WebSocket support
const server = createServer(app);

// Setup WebSocket server for Realtime API
const wss = new WebSocketServer({ server });
setupRealtimeWebSocket(wss);

// Start server
server.listen(PORT, () => {
    console.log(`\n🚀 Medication Adherence Chatbot Server is running!`);
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`💡 Make sure to set your OPENAI_API_KEY in .env file\n`);
});

