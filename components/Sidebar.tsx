
import React from 'react';
import { AsiIcon } from './icons';

interface SidebarProps {
    onPromptSelect: (prompt: string) => void;
    examplePrompts: string[];
}

const Sidebar: React.FC<SidebarProps> = ({ onPromptSelect, examplePrompts }) => {
    return (
        <aside className="w-64 md:w-80 h-full bg-brand-surface p-6 flex-col hidden sm:flex border-r border-brand-border">
            <div className="flex items-center gap-3 mb-8">
                <AsiIcon className="w-10 h-10 text-brand-primary" />
                <div>
                    <h1 className="text-xl font-bold text-white">ASI Simulator</h1>
                    <p className="text-sm text-brand-text-muted">Converse with a Super Intelligence</p>
                </div>
            </div>

            <div className="flex-grow overflow-y-auto pr-2">
                 <h2 className="text-sm font-semibold text-brand-text-muted mb-3 uppercase tracking-wider">Try an Example</h2>
                <div className="space-y-3">
                    {examplePrompts.map((prompt) => (
                        <button
                            key={prompt}
                            onClick={() => onPromptSelect(prompt)}
                            className="w-full text-left p-3 bg-brand-bg/50 rounded-lg text-sm text-brand-text hover:bg-brand-primary/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        >
                            {prompt}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-8 text-xs text-brand-text-muted">
                <p>&copy; 2024. This is a simulation. True ASI does not yet exist.</p>
            </div>
        </aside>
    );
};

export default Sidebar;
