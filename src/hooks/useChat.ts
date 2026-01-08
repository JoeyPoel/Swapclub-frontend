import { useState } from 'react';
import { askAssistant } from '../services/chat';
import { ChatMessage as ChatMessageType } from '../types/chat';

const INITIAL_MESSAGE: ChatMessageType = {
    id: '1',
    role: 'assistant',
    content: 'Hello! I am your AI Assistant. How can I help you today?',
    timestamp: new Date(),
};

export const useChat = () => {
    const [messages, setMessages] = useState<ChatMessageType[]>([INITIAL_MESSAGE]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async (content: string) => {
        const userMessage: ChatMessageType = {
            id: Date.now().toString(),
            role: 'user',
            content,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const history = messages.map(m => ({
                role: m.role,
                content: m.content
            }));

            const assistantAnswer = await askAssistant(content, history);
            const assistantMessage: ChatMessageType = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: assistantAnswer,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: ChatMessageType = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([INITIAL_MESSAGE]);
    };

    return {
        messages,
        isLoading,
        sendMessage,
        clearChat,
    };
};
