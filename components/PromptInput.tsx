"use client";
import React from 'react';
import { Network } from 'lucide-react';

interface PromptInputProps {
    value: string;
    onChange: (val: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

export default function PromptInput({ value, onChange, onGenerate, isLoading }: PromptInputProps) {
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            onGenerate();
        }
    };

    return (
        <div className="w-full h-full flex flex-col bg-[#1e293b] rounded-3xl shadow-xl overflow-hidden border border-slate-700">
            <div className="p-5 border-b border-slate-700/50 bg-[#0f172a] flex items-center gap-3 shrink-0">
                <Network className="w-5 h-5 text-sky-400" />
                <h2 className="font-bold text-slate-100">Architecture Prompt</h2>
            </div>
            
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your infrastructure here...\\n\\ne.g., 'A user connects to Cloudflare, which routes to a Node.js API. The API reads from a Redis Cache and writes to a Postgres database. Background workers process jobs from RabbitMQ.'"
                className="flex-1 w-full p-6 bg-transparent resize-none focus:outline-none text-slate-300 font-mono text-sm leading-relaxed custom-scrollbar placeholder:text-slate-600"
                spellCheck={false}
            />
            
            <div className="p-4 bg-[#0f172a] border-t border-slate-700/50 shrink-0 flex justify-between items-center text-xs text-slate-500 font-mono">
                <span>Press CMD/CTRL + Enter to generate</span>
            </div>
        </div>
    );
}
