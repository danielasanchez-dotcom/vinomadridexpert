import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, MODEL_NAME } from "../constants";

export const analyzeWineLabel = async (base64Image: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: "Analiza esta etiqueta de vino siguiendo estrictamente la estructura solicitada.",
          },
        ],
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4, // Lower temperature for more factual/structured output
      },
    });

    if (!response.text) {
      throw new Error("No analysis generated from the model.");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Hubo un problema analizando la imagen. Por favor intenta de nuevo.");
  }
};
