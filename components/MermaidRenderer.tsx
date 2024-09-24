"use client";
import React, { Component, ReactNode, useEffect, useRef } from 'react';
import mermaid from 'mermaid';
import { AlertTriangle } from 'lucide-react';

// Error Boundary specifically for Mermaid parsing crashes
interface ErrorBoundaryProps {
    children: ReactNode;
    code: string;
}
interface ErrorBoundaryState {
    hasError: boolean;
    errorText: string;
}

class MermaidErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, errorText: '' };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, errorText: error.message };
    }

    componentDidUpdate(prevProps: ErrorBoundaryProps) {
        if (prevProps.code !== this.props.code) {
            this.setState({ hasError: false, errorText: '' });
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-rose-50/50 rounded-2xl border border-rose-200">
                    <AlertTriangle className="w-12 h-12 text-rose-500 mb-4 opacity-50" />
                    <h3 className="text-lg font-bold text-rose-800 mb-2">Mermaid Syntax Error</h3>
                    <p className="text-sm text-rose-600 max-w-md mx-auto mb-4">
                        The AI generated invalid chart syntax. This happens occasionally with complex labels.
                    </p>
                    <div className="w-full text-left bg-white p-4 rounded-xl border border-rose-100 overflow-auto text-xs font-mono text-rose-900 max-h-32">
                        {this.state.errorText}
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

// Actual Renderer Component
function Renderer({ code }: { code: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        mermaid.initialize({ 
            startOnLoad: false,
            theme: 'base',
            themeVariables: {
                primaryColor: '#e0f2fe',
                primaryTextColor: '#0f172a',
                primaryBorderColor: '#38bdf8',
                lineColor: '#94a3b8',
                secondaryColor: '#f1f5f9',
                tertiaryColor: '#f8fafc'
            },
            fontFamily: 'inherit',
        });
        
        if (ref.current && code) {
            try {
                // Clear old graph
                ref.current.innerHTML = '';
                // Render new
                mermaid.render('mermaid-svg', code).then(({ svg }) => {
                    if (ref.current) {
                        ref.current.innerHTML = svg;
                    }
                });
            } catch (err) {
                // Let boundary catch it
                throw err;
            }
        }
    }, [code]);

    if (!code) return null;

    return <div ref={ref} className="mermaid-container flex justify-center items-center w-full h-full min-h-[400px]" />;
}

export default function MermaidRenderer({ code }: { code: string }) {
    if (!code) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                <Network className="w-16 h-16 mb-4 opacity-20" />
                <p>Waiting for architecture description...</p>
            </div>
        );
    }

    return (
        <MermaidErrorBoundary code={code}>
            <Renderer code={code} />
        </MermaidErrorBoundary>
    );
}

// Just for empty state
import { Network } from 'lucide-react';
