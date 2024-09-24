"use client";
import React from 'react';
import { ZoomIn, ZoomOut, Expand, Copy } from 'lucide-react';

interface DiagramControlsProps {
    zoomIn: () => void;
    zoomOut: () => void;
    resetTransform: () => void;
    rawCode: string;
}

export default function DiagramControls({ zoomIn, zoomOut, resetTransform, rawCode }: DiagramControlsProps) {
    const handleCopy = () => {
        navigator.clipboard.writeText(rawCode);
        alert("Mermaid code copied to clipboard!");
    };

    return (
        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-2xl shadow-lg border border-slate-200">
            <button 
                onClick={() => zoomIn()}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
                title="Zoom In"
            >
                <ZoomIn className="w-5 h-5" />
            </button>
            <button 
                onClick={() => zoomOut()}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
                title="Zoom Out"
            >
                <ZoomOut className="w-5 h-5" />
            </button>
            <button 
                onClick={() => resetTransform()}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
                title="Reset View"
            >
                <Expand className="w-5 h-5" />
            </button>
            
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            
            <button 
                onClick={handleCopy}
                disabled={!rawCode}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-600 transition-colors disabled:opacity-30"
                title="Copy Raw Mermaid Code"
            >
                <Copy className="w-5 h-5" />
            </button>
        </div>
    );
}
