"use client";
import { useState } from 'react';
import PromptInput from '@/components/PromptInput';
import MermaidRenderer from '@/components/MermaidRenderer';
import DiagramControls from '@/components/DiagramControls';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Layers, Loader2, Wand2 } from 'lucide-react';

export default function Home() {
    const [prompt, setPrompt] = useState("");
    const [mermaidCode, setMermaidCode] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        
        try {
            const res = await fetch("/api/mermaid", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });
            const data = await res.json();
            
            if (data.mermaid) {
                setMermaidCode(data.mermaid);
            } else {
                alert(data.error || "Failed to generate diagram.");
            }
        } catch (error) {
            console.error(error);
            alert("Error communicating with AI.");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-slate-100 font-sans flex flex-col h-screen overflow-hidden p-4 md:p-8">
            <div className="max-w-[1600px] mx-auto w-full flex flex-col h-full gap-6">
                
                <header className="flex justify-between items-end shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
                                <Layers className="w-6 h-6" />
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">AutoDiagrammer</h1>
                        </div>
                        <p className="text-slate-500 font-medium">Text-to-Mermaid infrastructure visualizer.</p>
                    </div>

                    <button 
                        onClick={handleGenerate}
                        disabled={loading || !prompt.trim()}
                        className="px-8 py-3.5 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-xl disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                        {loading ? 'Drawing...' : 'Generate SVG Diagram'}
                    </button>
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
                    
                    {/* Left Column: Prompt Input */}
                    <div className="lg:col-span-4 h-full relative">
                        <PromptInput 
                            value={prompt} 
                            onChange={setPrompt} 
                            onGenerate={handleGenerate} 
                            isLoading={loading} 
                        />
                    </div>

                    {/* Right Column: Interactive Diagram Viewer */}
                    <div className="lg:col-span-8 h-full bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative">
                        {loading ? (
                            <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
                                <Loader2 className="w-12 h-12 text-sky-500 animate-spin mb-4" />
                                <p className="font-bold text-slate-700">Writing Mermaid Syntax...</p>
                            </div>
                        ) : null}

                        <TransformWrapper
                            initialScale={1}
                            minScale={0.1}
                            maxScale={4}
                            centerOnInit={true}
                            wheel={{ step: 0.1 }}
                        >
                            {({ zoomIn, zoomOut, resetTransform }) => (
                                <React.Fragment>
                                    <DiagramControls 
                                        zoomIn={zoomIn} 
                                        zoomOut={zoomOut} 
                                        resetTransform={resetTransform} 
                                        rawCode={mermaidCode}
                                    />
                                    <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
                                        <div className="w-full h-full flex items-center justify-center p-12">
                                            <MermaidRenderer code={mermaidCode} />
                                        </div>
                                    </TransformComponent>
                                </React.Fragment>
                            )}
                        </TransformWrapper>
                    </div>

                </div>

            </div>
        </main>
    );
}
