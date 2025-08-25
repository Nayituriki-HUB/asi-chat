
import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { SendIcon } from './icons';

interface PromptInputProps {
    onSubmit: (message: string) => void;
    isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isLoading }) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [text]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onSubmit(text);
            setText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as any);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask the ASI to solve a complex problem..."
                rows={1}
                disabled={isLoading}
                className="w-full bg-brand-surface border border-brand-border rounded-lg py-3 pl-4 pr-14 resize-none focus:outline-none focus:ring-2 focus:ring-brand-primary transition-shadow text-brand-text placeholder-brand-text-muted disabled:opacity-50"
                style={{ maxHeight: '200px' }}
            />
            <button
                type="submit"
                disabled={isLoading || !text.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-primary hover:bg-brand-primary-hover disabled:bg-brand-border disabled:cursor-not-allowed transition-colors"
            >
                <SendIcon className="w-5 h-5 text-white" />
            </button>
        </form>
    );
};

export default PromptInput;
