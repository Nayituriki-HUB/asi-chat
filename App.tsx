
import React from 'react';
import { useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import type { ChatWindowHandle } from './components/ChatWindow';
import { EXAMPLE_PROMPTS } from './constants';

const App: React.FC = () => {
    const chatWindowRef = useRef<ChatWindowHandle>(null);

    const handlePromptSelect = (prompt: string) => {
        chatWindowRef.current?.submitMessage(prompt);
    };

    return (
        <div className="flex h-screen font-sans text-brand-text bg-brand-bg">
            <Sidebar onPromptSelect={handlePromptSelect} examplePrompts={EXAMPLE_PROMPTS} />
            <div className="flex-1 flex flex-col">
                <ChatWindow ref={chatWindowRef} />
            </div>
        </div>
    );
};

export default App;
