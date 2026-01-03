
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLoveMessage = async (type: 'apology' | 'proposal' | 'praise', nickname: string, senderName: string) => {
  const prompts = {
    apology: `Write a deeply sincere, poetic, and slightly fun-loving apology message from ${senderName} to his girlfriend ${nickname}. Mudit wants to say he's sorry for everything. Even though they haven't met in person, she is his whole world. Acknowledge that he might be a "big dummy" sometimes but his love for her is infinite. Keep it under 100 words.`,
    proposal: `Write a heart-melting marriage proposal from ${senderName} to ${nickname}. Mention that they haven't met in person yet, but her words have touched his heart more than anyone he's ever known. Focus on the day they started their journey, March 23, 2024, and their future together.`,
    praise: `List 5 unique and adorable reasons why ${nickname} is the best girlfriend in the world, written from the perspective of her boyfriend ${senderName}. Focus on how her words, her voice, and her digital presence since March 23, 2024, have made him fall in love without ever meeting. Be creative and sweet.`
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompts[type],
      config: {
        temperature: 0.9,
        topP: 0.95,
      }
    });
    return response.text || `My heart beats only for you, ${nickname}.`;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Words cannot express how much I love you, ${nickname}.`;
  }
};
