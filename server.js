import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import { Log, setToken } from './logging_middleware/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Set authentication token
setToken(process.env.NEXT_PUBLIC_API_TOKEN || "");

app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  Log("backend", "info", "server", `${req.method} ${req.path}`);
  next();
});

// API Routes
app.get('/api/notifications', async (req, res) => {
  try {
    Log("backend", "info", "api", "Fetching notifications from external API");
    
    const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN || ""}`
      }
    });
    
    Log("backend", "info", "api", "Notifications fetched successfully");
    res.json(response.data);
  } catch (err) {
    Log("backend", "error", "api", "Failed to fetch notifications");
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  Log("backend", "info", "health", "Health check passed");
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  Log("backend", "info", "server", `Server started on http://localhost:${PORT}`);
  console.log(`\n✅ Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Endpoints:`);
  console.log(`   - GET http://localhost:${PORT}/api/health`);
  console.log(`   - GET http://localhost:${PORT}/api/notifications\n`);
});
