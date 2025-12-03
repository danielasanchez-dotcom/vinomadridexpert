import OpenAI from "openai";
import { SYSTEM_INSTRUCTION, OPENAI_MODEL_NAME } from "../constants";

export const analyzeWithOpenAI = async (base64Image: string): Promise<string> => {
  const apiKey = process.env.API_KEY_OPENAI;
  
  if (!apiKey) {
    throw new Error("OpenAI API Key is missing.");
  }

  const openai = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true // Required for client-side usage
  });

  try {
    const response = await openai.chat.completions.create({
      model: OPENAI_MODEL_NAME,
      messages: [
        {
          role: "system",
          content: SYSTEM_INSTRUCTION,
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Analiza esta etiqueta de vino siguiendo estrictamente la estructura solicitada." },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      temperature: 0.4,
    });

    const text = response.choices[0]?.message?.content;

    if (!text) {
      throw new Error("No analysis generated from OpenAI.");
    }

    return text;
  } catch (error) {
    console.error("OpenAI API Error:", error);
    throw new Error("Hubo un problema analizando la imagen con OpenAI. Por favor intenta de nuevo.");
  }
};