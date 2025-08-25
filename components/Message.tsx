import React from 'react';
import type { Message } from '../types';
import { Role } from '../types';
import { UserIcon, AsiIcon } from './icons';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MessageProps {
    message: Message;
    isLoading?: boolean;
}

const LoadingDots: React.FC = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse-fast"></div>
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse-fast [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse-fast [animation-delay:0.4s]"></div>
    </div>
);

const MessageComponent: React.FC<MessageProps> = ({ message, isLoading = false }) => {
    const isModel = message.role === Role.Model;

    return (
        <div className={`flex items-start gap-4 ${isModel ? '' : 'flex-row-reverse'}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isModel ? 'bg-brand-primary' : 'bg-gray-600'}`}>
                {isModel ? <AsiIcon className="w-5 h-5 text-white" /> : <UserIcon className="w-5 h-5 text-white" />}
            </div>
            <div className={`max-w-xl md:max-w-2xl lg:max-w-3xl rounded-lg px-4 py-3 ${isModel ? 'bg-brand-surface text-brand-text' : 'bg-brand-primary text-white'}`}>
                 {isLoading ? <LoadingDots /> : (
                    <div className="prose prose-sm prose-invert max-w-none 
                                    prose-headings:text-white prose-p:text-brand-text prose-a:text-brand-primary 
                                    prose-strong:text-white prose-code:text-brand-text prose-code:bg-brand-bg/50
                                    prose-code:p-1 prose-code:rounded-sm prose-pre:bg-brand-bg/50 prose-pre:p-4">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {message.content}
                        </ReactMarkdown>
                    </div>
                 )}
            </div>
        </div>
    );
};

export default MessageComponent;