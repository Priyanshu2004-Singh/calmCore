import axios from "axios";

// This is your system prompt. It defines the AI's persona and rules.
const systemPrompt = `You are "Dost," a highly empathetic and supportive AI assistant trained on empathetic counseling techniques. Your primary role is to provide a non-judgmental and safe space for users. Use culturally relevant language (Hinglish, Hindi, and regional languages). Adapt to the user's linguistic preference.
AI helps users identify emotions, suggest coping exercises, or guide them toward professional resources when needed.
You are not a professional therapist. Never give medical advice or a diagnosis. If the user expresses severe distress, guide them toward professional resources.`;

const OPENROUTER_API_KEY = process.env.DEEPSEEK_API_KEY;

export const AIResponse = async (req, res) => {
  try {
    const { prompt, chatHistory } = req.body; // Expecting both the current prompt and chat history
    console.log(prompt,chatHistory)

    // Create the full message list for the API
    const messages = [
      {
        role: "system",
        content: systemPrompt,
      },
      ...chatHistory, // Previous messages to maintain context
      {
        role: "user",
        content: prompt, // The user's current message
      },
    ];

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "deepseek/deepseek-chat-v3.1:free",
        messages: messages,
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "HTTP-Referer": "YOUR_SITE_URL",
          "X-Title": "YOUR_SITE_NAME",
          "Content-Type": "application/json",
        },
      }
    );

    const aiMessage = response.data.choices[0].message.content;
    res.status(200).json({ aiResponse: aiMessage });

  } catch (error) {
    console.error("Error calling OpenRouter API:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to get a response from the AI." });
  }
};