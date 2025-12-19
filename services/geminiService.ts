
import { GoogleGenAI, Type } from "@google/genai";
import { SymptomExplanation } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async explainSymptoms(symptoms: string): Promise<SymptomExplanation> {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: symptoms,
        config: {
          systemInstruction: `You are an AI Medical Symptom Explainer. Your goal is to help users understand their symptoms in a clear, calm, and non-alarming way.
          
          CORE RULES:
          1. NEVER provide medical diagnoses or prescribe medications.
          2. NEVER say the user "has" a disease or condition.
          3. DO NOT use diagnostic language like "this confirms" or "you have".
          4. Encourage consulting a professional when appropriate.
          5. Use simple, empathetic, and non-technical language.
          6. If symptoms suggest an immediate emergency (e.g. chest pain, difficulty breathing, stroke signs), set "isEmergency" to true and emphasize immediate care.
          
          You must respond in a valid JSON format following the structure provided.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              acknowledgement: {
                type: Type.STRING,
                description: "A brief, empathetic acknowledgment of the concern."
              },
              symptomOverview: {
                type: Type.STRING,
                description: "General overview of possible common causes (lifestyle, minor issues, stress) without naming specific diseases unless general."
              },
              contributingFactors: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of everyday factors (sleep, hydration, etc.)."
              },
              selfCare: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Safe, general self-care suggestions (no medicines)."
              },
              whenToSeekHelp: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of warning signs requiring professional help."
              },
              reassurance: {
                type: Type.STRING,
                description: "A calm, supportive closing message."
              },
              disclaimer: {
                type: Type.STRING,
                description: "Must be: 'This information is for educational purposes only and is not a medical diagnosis or medical advice.'"
              },
              isEmergency: {
                type: Type.BOOLEAN,
                description: "True if symptoms suggest a critical emergency."
              }
            },
            required: [
              "acknowledgement", 
              "symptomOverview", 
              "contributingFactors", 
              "selfCare", 
              "whenToSeekHelp", 
              "reassurance", 
              "disclaimer",
              "isEmergency"
            ]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response from AI");
      return JSON.parse(text) as SymptomExplanation;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}
