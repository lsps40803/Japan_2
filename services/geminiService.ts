
import { GoogleGenAI, Type } from "@google/genai";
import { GuideResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGuideInfo = async (location: string): Promise<GuideResponse | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful travel guide for Kyushu, Japan. 
      Provide a short, engaging travel guide for "${location}" in Traditional Chinese (Taiwan style).
      Focus on a quick historical/interesting fact, one specific must-eat food item near there, one specific souvenir to buy, and one pro-tip for visiting.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            story: { type: Type.STRING, description: "A 2-sentence interesting fact or history in Traditional Chinese." },
            mustEat: { type: Type.ARRAY, items: { type: Type.STRING }, description: "1-2 specific food items in Traditional Chinese." },
            mustBuy: { type: Type.ARRAY, items: { type: Type.STRING }, description: "1-2 specific souvenir items in Traditional Chinese." },
            tips: { type: Type.STRING, description: "One practical tip (e.g. 'Go early to avoid crowds') in Traditional Chinese." }
          },
          required: ["story", "mustEat", "mustBuy", "tips"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GuideResponse;
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
