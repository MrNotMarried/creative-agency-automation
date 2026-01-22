'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, RotateCcw, Info } from 'lucide-react';
import Timeline from '@/components/project/Timeline';
import CreativeView from '@/components/project/CreativeView';
import PromptView from '@/components/project/PromptView';
import Sidebar from '@/components/Sidebar';

export default function ProjectPage({ params }: { params: { id: string } }) {
    const [activeStage, setActiveStage] = useState('direction');
    const [strategy, setStrategy] = useState<any>(null);
    const [direction, setDirection] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedStrategy = localStorage.getItem('currentProjectStrategy');
        if (storedStrategy) {
            const parsedStrat = JSON.parse(storedStrategy);
            // Auto-trigger Direction Agent if we have strategy but no direction
            if (storedStrategy && !direction && !loading) {
                generateDirection(JSON.parse(storedStrategy));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const generateDirection = async (strat: any) => {
        setLoading(true);
        try {
            const response = await fetch('/api/agent', {
                method: 'POST',
                body: JSON.stringify({
                    agentType: 'DIRECTOR',
                    context: { strategy: strat }
                })
            });
            const data = await response.json();
            setDirection(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-[var(--bg-void)]">
            <Sidebar />

            <main className="flex-1 ml-[var(--sidebar-width)] p-10 max-w-5xl mx-auto">

                {/* Header */}
                <header className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 rounded-lg hover:bg-[var(--glass-surface-hover)] transition-colors">
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold">Review Direction</h1>
                            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">Project: Summer Launch</p>
                        </div>
                    </div>
                    <button className="text-[var(--text-secondary)] hover:text-white">
                        <Info size={20} />
                    </button>
                </header>

                {/* Timeline */}
                <div className="mb-12">
                    <Timeline currentStage={activeStage} />
                </div>

                {/* AI Output Banner */}
                <div className="flex items-center justify-between bg-gradient-to-r from-blue-900/20 to-transparent border-l-4 border-blue-500 p-4 mb-8 rounded-r-lg">
                    <div>
                        <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wide mb-1">Creative Director Agent Output</h3>
                        <p className="text-sm text-gray-400">Please review the visual rules before the prompt generation phase.</p>
                    </div>
                    <div className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded text-xs font-bold flex items-center gap-2">
                        ✨ Gemini 1.5 Pro
                    </div>
                </div>

                {/* Main Content View (Swappable) */}
                <div className="mb-24">
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>
                            <p className="text-[var(--text-secondary)]">AI Agent Generating Direction...</p>
                        </div>
                    )}
                    {!loading && activeStage === 'direction' && <CreativeView data={direction} />}
                    {!loading && activeStage === 'script' && <PromptView />}
                    {activeStage === 'review' && (
                        <div className="text-center py-20 text-[var(--text-secondary)]">Review Stage Placeholder</div>
                    )}
                </div>

                {/* Action Bar (Sticky Bottom) */}
                <div className="fixed bottom-0 left-[var(--sidebar-width)] right-0 p-6 bg-[var(--bg-void)]/80 backdrop-blur-md border-t border-[var(--glass-border)] z-40">
                    <div className="max-w-4xl mx-auto flex items-center justify-between">
                        <div className="flex gap-4">
                            <button
                                onClick={() => setActiveStage('direction')}
                                className={`text-sm font-medium ${activeStage === 'direction' ? 'text-white' : 'text-gray-500'}`}
                            >
                                1. Direction
                            </button>
                            <button
                                onClick={() => setActiveStage('script')}
                                className={`text-sm font-medium ${activeStage === 'script' ? 'text-white' : 'text-gray-500'}`}
                            >
                                2. Assets
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--glass-border)] hover:bg-[var(--glass-surface-hover)] font-medium transition-colors">
                                <RotateCcw size={18} />
                                Revise
                            </button>
                            <button className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[var(--primary-accent)] text-white font-bold hover:brightness-110 shadow-lg shadow-blue-500/20 transition-all">
                                <CheckCircle size={18} />
                                {activeStage === 'script' ? 'Finalize Assets' : 'Approve Direction'}
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
