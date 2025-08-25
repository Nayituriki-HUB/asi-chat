
import React from 'react';
import { useState, useRef, useEffect, useImperativeHandle, forwardRef, useCallback } from 'react';
import type { Message } from '../types';
import { Role } from '../types';
import { streamASIResponse } from '../services/geminiService';
import MessageComponent from './Message';
import PromptInput from './PromptInput';
import { AsiIcon } from './icons';


export interface ChatWindowHandle {
    submitMessage: (message: string) => void;
}

const ChatWindow = forwardRef<ChatWindowHandle>((props, ref) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = useCallback(async (userMessage: string) => {
        if (isLoading || !userMessage.trim()) return;

        setIsLoading(true);
        setError(null);

        const newUserMessage: Message = {
            id: Date.now().toString(),
            role: Role.User,
            content: userMessage,
        };
        const modelMessagePlaceholder: Message = {
            id: (Date.now() + 1).toString(),
            role: Role.Model,
            content: "",
        };

        setMessages(prev => [...prev, newUserMessage, modelMessagePlaceholder]);

        try {
            const stream = streamASIResponse(userMessage);
            for await (const chunk of stream) {
                setMessages(prev =>
                    prev.map(msg =>
                        msg.id === modelMessagePlaceholder.id
                            ? { ...msg, content: msg.content + chunk }
                            : msg
                    )
                );
            }
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
             setMessages(prev =>
                prev.map(msg =>
                    msg.id === modelMessagePlaceholder.id
                        ? { ...msg, content: `Error: ${err.message || 'An unknown error occurred.'}` }
                        : msg
                )
            );
        } finally {
            setIsLoading(false);
        }
    }, [isLoading]);

    useImperativeHandle(ref, () => ({
        submitMessage: (message: string) => {
            handleSendMessage(message);
        },
    }));

    return (
        <div className="flex-1 flex flex-col bg-brand-bg h-full">
            <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                 {messages.length === 0 && !isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-brand-text-muted">
                        <AsiIcon className="w-24 h-24 mb-4 text-brand-border" />
                        <h2 className="text-2xl font-semibold text-brand-text">Artificial Super Intelligence</h2>
                        <p className="mt-2 max-w-md">
                            Ask me anything from designing a new energy system to explaining quantum physics. I'm here to solve problems and innovate.
                        </p>
                    </div>
                ) : (
                   messages.map((msg) => (
                    <MessageComponent key={msg.id} message={msg} />
                ))
                )}
                 {isLoading && messages[messages.length - 1]?.role === Role.Model && messages[messages.length - 1]?.content === "" && (
                     <MessageComponent key="loading" message={{id: 'loading', role: Role.Model, content: ''}} isLoading={true} />
                )}
                <div ref={messagesEndRef} />
            </main>
            <footer className="p-4 md:p-6 border-t border-brand-border bg-brand-bg">
                {error && <div className="text-red-500 text-center mb-2">{error}</div>}
                <PromptInput onSubmit={handleSendMessage} isLoading={isLoading} />
            </footer>
        </div>
    );
});

export default ChatWindow;
