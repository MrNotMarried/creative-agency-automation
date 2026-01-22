'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Info, Youtube, Instagram, MoreHorizontal, Video } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function NewProject() {
    const [formData, setFormData] = useState({
        projectName: 'Summer Launch 2024',
        brand: 'Lumina Tech',
        productDescription: '',
        objective: 'Brand Awareness',
        targetAudience: '',
        platforms: [] as string[],
    });

    const togglePlatform = (platform: string) => {
        setFormData(prev => ({
            ...prev,
            platforms: prev.platforms.includes(platform)
                ? prev.platforms.filter(p => p !== platform)
                : [...prev.platforms, platform]
        }));
    };

    const calculateProgress = () => {
        let filled = 0;
        if (formData.projectName) filled++;
        if (formData.brand) filled++;
        if (formData.productDescription) filled++;
        if (formData.objective) filled++;
        if (formData.targetAudience) filled++;
        if (formData.platforms.length > 0) filled++;
        return Math.round((filled / 6) * 100);
    };

    return (
        <div className="flex min-h-screen bg-[var(--bg-void)]">
            <Sidebar />

            <main className="flex-1 ml-[var(--sidebar-width)] flex flex-col items-center py-10 px-8">

                {/* Top Header */}
                <div className="w-full max-w-2xl mb-8 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-white transition-colors">
                        <ChevronLeft size={20} />
                        <span className="font-medium">Master Creative Brief</span>
                    </Link>
                </div>

                <div className="w-full max-w-2xl">

                    {/* Progress Bar */}
                    <div className="mb-8">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                            <span>Brief Completion</span>
                            <span className="text-blue-400">{calculateProgress()}%</span>
                        </div>
                        <div className="h-1 w-full bg-[#1F2937] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                                style={{ width: `${calculateProgress()}%` }}
                            ></div>
                        </div>
                    </div>

                    <div className="glass-panel p-8 space-y-10">

                        {/* Project Identity */}
                        <section className="space-y-4">
                            <h3 className="text-lg font-bold">Project Identity</h3>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">Project Name</label>
                                <input
                                    type="text"
                                    value={formData.projectName}
                                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                                    className="w-full bg-[var(--bg-void)] border border-[var(--glass-border)] rounded-lg p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                                    placeholder="e.g. Q3 Marketing Push"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">Brand</label>
                                <input
                                    type="text"
                                    value={formData.brand}
                                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                    className="w-full bg-[var(--bg-void)] border border-[var(--glass-border)] rounded-lg p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                                    placeholder="e.g. Nike"
                                />
                            </div>
                        </section>

                        {/* Product & Service */}
                        <section className="space-y-4">
                            <h3 className="text-lg font-bold">Product & Service</h3>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">What are we promoting?</label>
                                <textarea
                                    value={formData.productDescription}
                                    onChange={(e) => setFormData({ ...formData, productDescription: e.target.value })}
                                    className="w-full h-32 bg-[var(--bg-void)] border border-[var(--glass-border)] rounded-lg p-4 text-white focus:border-blue-500 focus:outline-none transition-colors resize-none"
                                    placeholder="Describe the product or service features..."
                                />
                            </div>
                        </section>

                        {/* Strategic Direction */}
                        <section className="space-y-4">
                            <h3 className="text-lg font-bold">Strategic Direction</h3>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-[var(--text-secondary)]">Primary Objective</label>
                                    <Info size={14} className="text-[var(--text-tertiary)]" />
                                </div>
                                <div className="relative">
                                    <select
                                        value={formData.objective}
                                        onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                                        className="w-full bg-[var(--bg-void)] border border-[var(--glass-border)] rounded-lg p-4 text-white appearance-none focus:border-blue-500 focus:outline-none"
                                    >
                                        <option>Brand Awareness</option>
                                        <option>Conversion / Sales</option>
                                        <option>User Retention</option>
                                        <option>Product Launch</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-secondary)]">
                                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor"><path d="M1 1.5L6 6.5L11 1.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-[var(--text-secondary)]">Target Audience</label>
                                <input
                                    type="text"
                                    value={formData.targetAudience}
                                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                                    className="w-full bg-[var(--bg-void)] border border-[var(--glass-border)] rounded-lg p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                                    placeholder="e.g. Gen Z Tech Enthusiasts, 18-24"
                                />
                            </div>
                        </section>

                        {/* Distribution */}
                        <section className="space-y-4">
                            <h3 className="text-lg font-bold">Distribution</h3>
                            <label className="text-sm font-medium text-[var(--text-secondary)]">Primary Platform</label>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => togglePlatform('tiktok')}
                                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${formData.platforms.includes('tiktok')
                                        ? 'bg-blue-500/10 border-blue-500 text-white'
                                        : 'bg-transparent border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]'
                                        }`}
                                >
                                    <Video size={20} />
                                    <span className="font-medium">TikTok</span>
                                </button>

                                <button
                                    onClick={() => togglePlatform('instagram')}
                                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${formData.platforms.includes('instagram')
                                        ? 'bg-pink-500/10 border-pink-500 text-white'
                                        : 'bg-transparent border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]'
                                        }`}
                                >
                                    <Instagram size={20} />
                                    <span className="font-medium">Instagram</span>
                                </button>

                                <button
                                    onClick={() => togglePlatform('youtube')}
                                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${formData.platforms.includes('youtube')
                                        ? 'bg-red-500/10 border-red-500 text-white'
                                        : 'bg-transparent border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]'
                                        }`}
                                >
                                    <Youtube size={20} />
                                    <span className="font-medium">YouTube</span>
                                </button>

                                <button
                                    onClick={() => togglePlatform('other')}
                                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${formData.platforms.includes('other')
                                        ? 'bg-gray-500/10 border-gray-500 text-white'
                                        : 'bg-transparent border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]'
                                        }`}
                                >
                                    <MoreHorizontal size={20} />
                                    <span className="font-medium">Other</span>
                                </button>
                            </div>
                        </section>

                        {/* Action */}
                        <div className="pt-6 border-t border-[var(--glass-border)]">
                            <button
                                onClick={async () => {
                                    try {
                                        const response = await fetch('/api/agent', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({
                                                agentType: 'STRATEGY',
                                                context: { brief: formData }
                                            })
                                        });

                                        if (response.ok) {
                                            const strategy = await response.json();
                                            // Mock persistence
                                            localStorage.setItem('currentProjectBrief', JSON.stringify(formData));
                                            localStorage.setItem('currentProjectStrategy', JSON.stringify(strategy));
                                            window.location.href = '/projects/1';
                                        } else {
                                            console.error('API Error');
                                        }
                                    } catch (e) {
                                        console.error(e);
                                    }
                                }}
                                className="block w-full text-center bg-[#2563EB] text-white font-bold text-lg py-4 rounded-xl hover:brightness-110 transition-all shadow-lg shadow-blue-500/30"
                            >
                                ✨ Generate Strategy
                            </button>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
