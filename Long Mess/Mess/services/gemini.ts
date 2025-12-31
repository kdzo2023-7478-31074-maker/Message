
import { GoogleGenAI, Type } from "@google/genai";
import { FlowerStyle } from "../types";

export const analyzeImage = async (base64Image: string): Promise<FlowerStyle> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-3-flash-preview for efficient image-to-JSON extraction
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(',')[1] || base64Image
          }
        },
        {
          text: "Analyze this image of flowers. Identify the primary colors and the structural characteristics of the flowers. Return a JSON object with: 'colors' (array of 5 hex codes), 'petalCount' (integer, 3-12), 'petalRoundness' (number, 0.1 to 1.0), 'bloomDensity' (integer, 5-30), and 'name' (a short descriptive name for this style)."
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          colors: { type: Type.ARRAY, items: { type: Type.STRING } },
          petalCount: { type: Type.INTEGER },
          petalRoundness: { type: Type.NUMBER },
          bloomDensity: { type: Type.INTEGER },
          name: { type: Type.STRING }
        },
        required: ["colors", "petalCount", "petalRoundness", "bloomDensity", "name"]
      }
    }
  });

  // response.text is a getter property, not a function.
  const text = response.text;
  return text ? JSON.parse(text) : {} as FlowerStyle;
};
