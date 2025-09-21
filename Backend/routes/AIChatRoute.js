// Example using Express.js
import express from 'express';
import { AIResponse } from '../Controllers/AIChatController.js'; // Adjust the path as needed

const router = express.Router();

// Define the route for your AI chat endpoint
router.post('/chat', AIResponse);

export default router;