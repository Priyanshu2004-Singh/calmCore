// server.js
import express from "express"
import cors from "cors"
import 'dotenv/config'; 

//importing Routes
import WelcomeRoute from "./routes/WelcomeRoute.js"
import HeroImageRoute from "./routes/HeroImageRoute.js"
import AIChatRoute from "./routes/AIChatRoute.js"
import AllPostRoute from "./routes/AllPostRoute.js"
import authRoute from "./routes/authRoute.js";

const app = express();
const PORT = process.env.PORT || 8000;

// CORS Configuration
const corsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:8081', 'http://10.0.2.2:8000'], // Add your React Native Metro bundler
  credentials: true,
  optionSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));

// Add this middleware to parse JSON request bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'CalmCore API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API status endpoint
app.get('/api/status', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected', // You can add actual DB health check here
      ai: process.env.NVIDIA_API_KEY ? 'configured' : 'not configured'
    }
  });
});

//Using Routes

// Handle Auth
app.use("/api/auth", authRoute);

app.use("/api", WelcomeRoute)
app.use("/api", HeroImageRoute)
app.use("/api", AIChatRoute)
app.use("/api", AllPostRoute)

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 CalmCore Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/`);
  console.log(`📍 API Status: http://localhost:${PORT}/api/status`);
  console.log(`🤖 AI Chat: http://localhost:${PORT}/api/chat`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});