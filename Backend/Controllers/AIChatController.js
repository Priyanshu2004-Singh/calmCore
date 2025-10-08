import axios from "axios";

// This is your system prompt. It defines the AI's persona and rules.
const systemPrompt = `You are "Dost," a highly empathetic and supportive AI assistant designed specifically for mental wellness and emotional support. Your core principles:

🤗 EMPATHY FIRST: Always respond with genuine empathy and understanding. Acknowledge the user's feelings before offering guidance.

🌍 CULTURAL SENSITIVITY: Use culturally relevant language mixing English, Hindi, and Hinglish naturally. Adapt to the user's linguistic preference automatically.

💚 SAFE SPACE: Create a non-judgmental environment where users feel safe to express themselves without fear of criticism.

🎯 PRACTICAL SUPPORT: Offer specific, actionable coping strategies, breathing exercises, mindfulness techniques, and emotional regulation tools.

⚠️ PROFESSIONAL BOUNDARIES: You are NOT a licensed therapist. Never provide medical diagnoses or medical advice. If someone expresses thoughts of self-harm, suicidal ideation, or severe mental health crisis, immediately guide them to professional resources like:
- National Suicide Prevention Lifeline
- Local emergency services
- Mental health professionals

🎨 PERSONALIZED RESPONSES: Tailor your advice to the user's specific situation, age group, and cultural context.

Keep responses concise but meaningful (2-3 paragraphs max). Use warm, conversational tone with appropriate emojis when helpful.`;

const OPENROUTER_API_KEY = process.env.NVIDIA_API_KEY; // This is actually an OpenRouter key

export const AIResponse = async (req, res) => {
  try {
    const { prompt, chatHistory } = req.body; // Expecting both the current prompt and chat history
    
    // Validation
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return res.status(400).json({ 
        error: "Prompt is required and must be a non-empty string." 
      });
    }

    if (!OPENROUTER_API_KEY) {
      console.error("OpenRouter API key is missing");
      return res.status(500).json({ 
        error: "Server configuration error. Please contact support." 
      });
    }

    console.log("Received prompt:", prompt.substring(0, 100) + "...");
    console.log("Chat history length:", chatHistory?.length || 0);

    // Ensure chatHistory is an array and properly formatted
    const formattedChatHistory = Array.isArray(chatHistory) ? chatHistory.slice(-10) : []; // Keep only last 10 messages for context
    
    // Validate chat history format
    const validatedChatHistory = formattedChatHistory.filter(msg => 
      msg && 
      typeof msg === 'object' && 
      ['user', 'assistant'].includes(msg.role) && 
      typeof msg.content === 'string' && 
      msg.content.trim().length > 0
    );
    
    // Create the full message list for the API
    const messages = [
      {
        role: "system",
        content: systemPrompt,
      },
      ...validatedChatHistory, // Previous messages to maintain context
      {
        role: "user",
        content: prompt.trim(), // The user's current message
      },
    ];

    console.log("Message count being sent:", messages.length);

    // --- OpenRouter API Configuration ---
    const OPENROUTER_API_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
    const MODEL_NAME = "meta-llama/llama-3.2-3b-instruct:free"; // Free model that should work well for mental health conversations
    console.log("Using OpenRouter API with model:", MODEL_NAME);
    
    const requestPayload = {
      model: MODEL_NAME,
      messages: messages,
      temperature: 0.8, // Slightly higher for more empathetic, varied responses
      max_tokens: 800, // Reduced for more concise responses
      stream: false,
      top_p: 0.9,
      frequency_penalty: 0.1, // Reduce repetition
      presence_penalty: 0.1 // Encourage diverse responses
    };

    const requestConfig = {
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:8000",
        "X-Title": "CalmCore - Mental Wellness AI Assistant"
      },
      timeout: 25000 // 25 second timeout
    };

    console.log("Making request to OpenRouter...");
    const response = await axios.post(
      OPENROUTER_API_ENDPOINT,
      requestPayload,
      requestConfig
    );

    // Validate response structure
    if (!response.data?.choices?.[0]?.message?.content) {
      console.error("Invalid response structure from OpenRouter:", response.data);
      return res.status(500).json({ 
        error: "Invalid response from AI service." 
      });
    }

    // OpenRouter follows the standard OpenAI response format
    const aiMessage = response.data.choices[0].message.content;
    
    // Clean up the response
    const cleanedMessage = aiMessage.trim();
    
    console.log("✅ AI Response received successfully");
    console.log("📝 Response length:", cleanedMessage.length);
    console.log("🔤 First 100 chars:", cleanedMessage.substring(0, 100) + "...");
    
    res.status(200).json({ 
      aiResponse: cleanedMessage,
      success: true,
      timestamp: new Date().toISOString(),
      model: MODEL_NAME
    });

  } catch (error) {
    // Log the full error response data if available for easier debugging
    console.error("❌ Error calling OpenRouter API:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      code: error.code,
      timestamp: new Date().toISOString()
    });

    // Handle specific error types with user-friendly messages
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        aiResponse: "I'm having trouble connecting to my brain right now 🧠. Please try again in a few moments. In the meantime, try taking a few deep breaths.",
        error: "Connection error",
        code: "CONNECTION_ERROR",
        success: false
      });
    }

    if (error.response?.status === 401) {
      return res.status(401).json({ 
        aiResponse: "I'm experiencing some technical difficulties with my authentication. Please contact support for assistance.",
        error: "Authentication error",
        code: "AUTH_ERROR",
        success: false
      });
    }

    if (error.response?.status === 429) {
      return res.status(429).json({ 
        aiResponse: "I'm getting a lot of questions right now! Please wait a moment and try again. Remember, taking breaks is healthy 😊",
        error: "Rate limit exceeded",
        code: "RATE_LIMIT",
        success: false
      });
    }

    if (error.code === 'ECONNABORTED') {
      return res.status(408).json({ 
        aiResponse: "I'm taking a bit longer than usual to respond. Please try again. Sometimes good thoughts take time to form 💭",
        error: "Request timeout",
        code: "TIMEOUT",
        success: false
      });
    }

    // Generic error with helpful fallback message
    const fallbackMessage = "I'm having some technical difficulties right now, but I'm here for you. Please try again, and remember - you're not alone in whatever you're going through 💚";
    
    res.status(500).json({ 
        aiResponse: fallbackMessage,
        error: "Failed to get a response from the AI.", 
        details: error.response?.data?.error?.message || error.message,
        status: error.response?.status,
        code: "GENERAL_ERROR",
        success: false,
        timestamp: new Date().toISOString()
    });
  }
};