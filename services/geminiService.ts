import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DecompositionResult } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Module 2: Gravity Launch
 * Generates a single, specific 5-minute micro-task.
 */
export const generateMicroTask = async (): Promise<string> => {
  if (!apiKey) {
    console.warn("No API Key provided, returning mock data.");
    return "Organize the files on your desktop by date.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "You are an anti-procrastination engine. Give me exactly ONE, very specific, actionable micro-task that takes less than 5 minutes to complete. It should be simple enough to break inertia. Do not explain, just state the task.",
    });
    
    return response.text?.trim() || "Drink a glass of water.";
  } catch (error) {
    console.error("Gemini API Error (MicroTask):", error);
    return "Stretch your arms for 30 seconds.";
  }
};

/**
 * Module 3: Chaos Decomposition
 * Breaks down a complex problem into analysis and 2 steps.
 */
export const decomposeChaos = async (problem: string): Promise<DecompositionResult> => {
  if (!apiKey) {
    console.warn("No API Key provided, returning mock data.");
    return {
      analysis: "Mock Analysis: The problem seems large because it's undefined.",
      step1: "Spend 5 minutes writing down all sub-tasks.",
      step2: "Pick the easiest sub-task and schedule it."
    };
  }

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      analysis: {
        type: Type.STRING,
        description: "A brief, empathetic analysis of why this problem feels overwhelming (max 2 sentences).",
      },
      step1: {
        type: Type.STRING,
        description: "An immediate, pressure-free 5-minute action to start.",
      },
      step2: {
        type: Type.STRING,
        description: "The next logical planning step.",
      },
    },
    required: ["analysis", "step1", "step2"],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Decompose this problem: "${problem}". Break it down into a tiny first step and a follow-up.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as DecompositionResult;
  } catch (error) {
    console.error("Gemini API Error (Decomposition):", error);
    return {
      analysis: "Unable to connect to the cosmic mind (API Error).",
      step1: "Check your internet connection.",
      step2: "Try again later."
    };
  }
};