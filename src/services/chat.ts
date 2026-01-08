import { ChatResponse } from "../types/chat";
import api from "./api";

/**
 * Sends a message to the AI Assistant and returns the response.
 * @param message The user's message.
 * @param history The conversation history.
 * @returns The AI's response data.
 */
export async function askAssistant(message: string, history: { role: 'user' | 'assistant', content: string }[] = []): Promise<string> {
    try {
        const response = await api.post<ChatResponse>("/chat", { question: message, history });
        return response.data.answer;
    } catch (error) {
        console.error("Error calling AI Assistant:", error);
        throw error;
    }
}
