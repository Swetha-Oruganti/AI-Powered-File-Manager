const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

// IMPORTANT: Load env variables BEFORE importing modules that use them
dotenv.config();

const fileManagerRoutes = require('./fileManagerAI');
const fileSummarizerRoutes = require('./fileSummarizer');
const pptGeneratorRoutes = require('./pptGenerator');
const systemInfoRoutes = require('./systemInfo');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/api/files', fileManagerRoutes);
app.use('/api/summarize', fileSummarizerRoutes);
app.use('/api/ppt', pptGeneratorRoutes);
app.use('/api/system', systemInfoRoutes);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatbot', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Gemini API configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

const ChatSchema = new mongoose.Schema({
  message: String,
  response: String,
  timestamp: { type: Date, default: Date.now }
});

const Chat = mongoose.model('Chat', ChatSchema);

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: 'Gemini API key not configured' });
    }

    // Add retry logic for API calls
    let apiResponse;
    let retries = 3;

    while (retries > 0) {
      try {
        apiResponse = await axios.post(
          GEMINI_API_URL,
          {
            contents: [
              {
                parts: [
                  {
                    text: message
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 1024,
            }
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': GEMINI_API_KEY
            },
            timeout: 30000
          }
        );
        break; // Success, exit loop
      } catch (error) {
        retries--;
        console.error(`API attempt failed (${3 - retries}/3):`, error.response?.status);
        if (retries === 0) {
          throw error; // Re-throw the error after all retries
        }
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    const response = apiResponse.data.candidates[0].content.parts[0].text;

    const chat = new Chat({ message, response });
    await chat.save();

    res.json({ response });
  } catch (error) {
    console.error('Detailed error:', error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data?.error?.message || error.message || 'Something went wrong' });
  }
});

app.get('/api/chats', async (req, res) => {
  try {
    const chats = await Chat.find().sort({ timestamp: -1 }).limit(50);
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch chats' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});