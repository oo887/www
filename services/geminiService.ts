import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API Client
// Note: API_KEY is strictly retrieved from process.env.API_KEY as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a creative description or welcome message for the webpage.
 */
export const generatePageDescription = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a short, poetic, and inspiring welcome message for a user's very first modern web page built with React. Keep it under 2 sentences. Language: Chinese (Simplified).",
    });
    
    return response.text || "欢迎来到这个全新的数字世界。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};