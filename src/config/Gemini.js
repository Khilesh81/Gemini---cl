
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-2.0-flash";
const API_KEY = "AIzaSyAi-Y_bvX7UMTFUfu3kZo2IoGJq_mRFVHo"; // Replace with your actual API key

async function runChat(prompt) {
  try {
    // Initialize Gemini client
    const genAI = new GoogleGenerativeAI(API_KEY);

    // Get the model
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    // Configure generation
    const generationConfig = {
      temperature: 1,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192,
    };

    // Safety settings
    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

    // Start chat
    const chat = model.startChat({
      generationConfig,
      safetySettings,
      history: [],
    });

    // Send user prompt
    const result = await chat.sendMessage(prompt);
    const response = result.response;

    console.log("💬 Gemini Response:", response.text());
    return response.text();
    
  } catch (error) {
    console.error("❌ Error in runChat:", error);
    return "Error generating response.";
  }
}

// Example usage
export default runChat;

