import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey });

export const generateSectionContent = async (
  topic: string,
  context: string = "Sunrise Education (sun.edu.my)"
): Promise<{ text: string; sources: { title: string; uri: string }[] }> => {
  if (!apiKey) {
    return {
      text: "API Key is missing. Please configure the environment to use AI generation.",
      sources: []
    };
  }

  try {
    const prompt = `
      You are a friendly, cheerful, and clear copywriter for Sunrise Education.
      Write a short, engaging section about "${topic}".
      Target Audience: Parents and students.
      Tone: Warm, professional, inviting.
      Context: ${context}.
      Keep it under 200 words. Use Google Search to find accurate details if possible.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "Could not generate content.";
    
    // Extract grounding metadata if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri && web.title)
      .map((web: any) => ({ title: web.title, uri: web.uri }));

    return { text, sources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Currently unable to reach our AI services. Please try again later.",
      sources: []
    };
  }
};
