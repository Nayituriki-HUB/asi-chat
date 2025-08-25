
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';

// NOTE: This is a placeholder for a secure API key handling mechanism.
// In a real application, this should be handled by a backend service
// or a secure environment variable injection method.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.error("API_KEY is not set. Please set the environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function* streamASIResponse(userPrompt: string) {
    try {
        const responseStream = await ai.models.generateContentStream({
            model: "gemini-2.5-flash",
            contents: userPrompt,
            config: {
                systemInstruction: SYSTEM_PROMPT,
            },
        });

        for await (const chunk of responseStream) {
            yield chunk.text;
        }
    } catch (error) {
        console.error("Error streaming ASI response:", error);
        throw new Error("Failed to get response from ASI. Please check your API key and network connection.");
    }
}
