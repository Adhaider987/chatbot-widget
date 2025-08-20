// server/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Store active sessions
const sessions = new Map();
const messages = new Map();

// Simulate bot responses
const botResponses = [
  "Thanks for reaching out! How can I help you today?",
  "I understand your concern. Let me assist you with that.",
  "That's a great question! Here's what I can tell you...",
  "I'd be happy to help you resolve this issue.",
  "Let me check that for you. One moment please...",
  "Is there anything else I can help you with?"
];

const getRandomResponse = () => {
  return botResponses[Math.floor(Math.random() * botResponses.length)];
};

// Initialize chat session
app.post('/api/chat/init', (req, res) => {
  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const { userId, userAgent, url } = req.body;
  
  sessions.set(sessionId, {
    userId,
    userAgent,
    url,
    startTime: new Date(),
    isActive: true
  });
  
  messages.set(sessionId, []);
  
  console.log(`📱 New chat session: ${sessionId}`);
  
  res.json({
    sessionId,
    welcomeMessage: "Hello! I'm here to help. What can I assist you with today?",
    status: 'success'
  });
});

// Handle chat messages
app.post('/api/chat/message', async (req, res) => {
  const { sessionId, message, userId } = req.body;
  
  if (!sessions.has(sessionId)) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const sessionMessages = messages.get(sessionId) || [];
  
  // Store user message
  const userMessage = {
    id: Date.now(),
    text: message,
    sender: 'user',
    timestamp: new Date()
  };
  
  sessionMessages.push(userMessage);
  
  console.log(`💬 User message: ${message}`);
  
  // Simulate typing delay
  setTimeout(() => {
    // Generate bot response
    let botResponse = getRandomResponse();
    
    // Simple keyword responses
    if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
      botResponse = "Hello! Great to meet you. How can I assist you today?";
    } else if (message.toLowerCase().includes('help')) {
      botResponse = "I'm here to help! What specific issue are you facing?";
    } else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
      botResponse = "Let me connect you with our sales team for pricing information.";
    } else if (message.toLowerCase().includes('technical') || message.toLowerCase().includes('bug')) {
      botResponse = "I'll escalate this to our technical support team. Can you provide more details?";
    }
    
    const botMessage = {
      id: Date.now() + 1,
      text: botResponse,
      sender: 'bot',
      timestamp: new Date()
    };
    
    sessionMessages.push(botMessage);
    messages.set(sessionId, sessionMessages);
    
    console.log(`🤖 Bot response: ${botResponse}`);
    
    res.json({
      message: botResponse,
      isFromBot: true,
      timestamp: new Date(),
      sessionId
    });
  }, Math.random() * 2000 + 500); // 0.5-2.5 second delay
});

// Check online status
app.get('/api/status', (req, res) => {
  res.json({
    online: true,
    supportHours: '9 AM - 5 PM EST',
    averageResponseTime: '< 2 minutes'
  });
});

// Get session messages (for debugging)
app.get('/api/chat/messages/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const sessionMessages = messages.get(sessionId) || [];
  
  res.json({
    sessionId,
    messages: sessionMessages,
    session: sessions.get(sessionId)
  });
});

// List all sessions (for debugging)
app.get('/api/admin/sessions', (req, res) => {
  const allSessions = Array.from(sessions.entries()).map(([id, data]) => ({
    id,
    ...data,
    messageCount: messages.get(id)?.length || 0
  }));
  
  res.json(allSessions);
});

app.listen(PORT, () => {
  console.log(`🚀 Mock API server running at http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/chat/init`);
  console.log(`   POST http://localhost:${PORT}/api/chat/message`);
  console.log(`   GET  http://localhost:${PORT}/api/status`);
  console.log(`   GET  http://localhost:${PORT}/api/admin/sessions`);
});