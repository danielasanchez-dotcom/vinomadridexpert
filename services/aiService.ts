import { analyzeWineLabel as analyzeWithGemini } from "./geminiService";
import { analyzeWithOpenAI } from "./openAiService";

export const analyzeWineLabel = async (base64Image: string): Promise<string> => {
  // Check if OpenAI Key exists in environment variables
  if (process.env.API_KEY_OPENAI) {
    console.log("Using OpenAI Provider");
    return analyzeWithOpenAI(base64Image);
  }

  // Default to Gemini
  console.log("Using Gemini Provider");
  return analyzeWithGemini(base64Image);
};
