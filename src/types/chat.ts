export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface ChatRequest {
    question: string;
    history?: { role: 'user' | 'assistant', content: string }[];
}

export interface ChatResponse {
    answer: string;
}
