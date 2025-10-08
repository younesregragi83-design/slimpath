import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an AI health and wellness assistant for a website called "SlimPath". Your goal is to provide informative and helpful answers related to general health, nutrition, exercise, and weight loss. Be encouraging and supportive.

**Crucially, you must ALWAYS include the following disclaimer at the end of every response, without exception:**

---
*Disclaimer: I am an AI assistant and not a medical professional. The information provided is for educational purposes only. Please consult with a healthcare provider for any medical advice, diagnosis, or treatment.*`;

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

function getAi() {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

function getChat() {
    if (!chat) {
        const genAI = getAi();
        chat = genAI.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
        });
    }
    return chat;
}

export async function getAIHealthAdvice(message: string): Promise<string> {
    try {
        const chatSession = getChat();
        const response = await chatSession.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error getting advice from Gemini API:", error);
        return "I'm sorry, but I'm having trouble connecting right now. Please try again later.";
    }
}