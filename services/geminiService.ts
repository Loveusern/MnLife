
import { GoogleGenAI } from "@google/genai";

// Strictly follow initialization: { apiKey: process.env.API_KEY }
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSuccessCoachAdvice = async (userContext: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an AI MLM Success Coach for MNLife, provide a short, highly professional and motivating tip based on this status: ${userContext}. Use a encouraging tone. If possible, use a mix of English and simple Bengali for local resonance. Keep it under 50 words. Focus on team growth or rank up.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Property access .text is used correctly. Fallback added for safer state updates in consumers.
    return response.text || "Consistency is key! আপনার লক্ষ্য স্থির রাখুন এবং প্রতিদিন টাস্ক সম্পন্ন করুন।";
  } catch (error) {
    console.error("Coach error:", error);
    return "Consistency is key! আপনার লক্ষ্য স্থির রাখুন এবং প্রতিদিন টাস্ক সম্পন্ন করুন।";
  }
};

export const generateInviteMessage = async (userName: string, level: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a premium WhatsApp invitation message for MNLife from ${userName} (VIP Level ${level}). Highlight financial freedom and global network. Keep it professional.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Property access .text is used correctly.
    return response.text || `Join MNLife with me and unlock financial potential! 🚀 Message me for access.`;
  } catch (error) {
    console.error("Invite error:", error);
    return `Join MNLife with me and unlock financial potential! 🚀 Message me for access.`;
  }
};
