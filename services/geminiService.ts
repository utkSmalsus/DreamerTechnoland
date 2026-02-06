
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Service to handle AI-powered technical recommendations using Gemini.
 */
export async function getAITechRecommendation(projectDescription: string) {
  try {
    // Fix: Initialize GoogleGenAI inside the function to ensure it uses the most up-to-date API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Fix: Use 'gemini-3-pro-preview' for complex text tasks involving technical reasoning and coding
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Suggest the ideal tech stack and required developer roles for the following project description: "${projectDescription}". Be concise.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            techStack: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of recommended technologies"
            },
            roles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Recommended developer roles (e.g., Senior React Dev)"
            },
            summary: {
              type: Type.STRING,
              description: "Brief rationale for these choices"
            }
          },
          required: ["techStack", "roles", "summary"]
        }
      }
    });

    // Fix: Safely access the .text property (getter) and handle potential undefined values
    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      return null;
    }
    
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
}