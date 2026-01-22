import { Share2, Lock, Edit2, Check, X } from 'lucide-react';
import Image from 'next/image';

export default function CreativeView({ data }: { data?: any }) {
    // Fallback if no real data yet
    if (!data) return null;

    const { visualMood, designLanguage, dos, donts } = data;
    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            {/* Visual Mood Section */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold">Visual Mood</h3>
                        <span className="text-[var(--text-secondary)] text-sm">(Locked)</span>
                        <Lock size={14} className="text-[var(--text-secondary)]" />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="aspect-square rounded-xl overflow-hidden bg-gray-800 relative group">
                        <div className="absolute inset-0 bg-[#000000] opacity-20 group-hover:opacity-0 transition-opacity"></div>
                        {/* Using colored divs as placeholder for images to avoid broken links if unsplash fails */}
                        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                            <span className="text-[var(--text-tertiary)] text-xs">Architectural</span>
                        </div>
                    </div>
                    <div className="aspect-square rounded-xl overflow-hidden bg-gray-800 relative">
                        <div className="w-full h-full bg-gradient-to-bl from-blue-900 to-black flex items-center justify-center">
                            <span className="text-blue-400/50 text-xs">Cyber Interface</span>
                        </div>
                    </div>
                    <div className="aspect-square rounded-xl overflow-hidden bg-gray-800 relative">
                        <div className="w-full h-full bg-gradient-to-tr from-gray-200 to-gray-400 flex items-center justify-center">
                            <span className="text-black/50 text-xs">Minimal</span>
                        </div>
                    </div>
                    <div className="aspect-square rounded-xl overflow-hidden bg-gray-800 relative">
                        <div className="w-full h-full bg-black flex items-center justify-center border border-gray-800">
                            <span className="text-gray-500 text-xs">Dark Mode</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Design Language Card */}
            <section className="glass-panel p-6 bg-blue-500/5 border-blue-500/20">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center">
                        <Share2 size={16} />
                    </div>
                    <h3 className="text-lg font-bold">Design Language</h3>
                </div>

                <div className="space-y-6">
                    <div>
                        <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Typography</p>
                        <p className="text-sm leading-relaxed">
                            <span className="font-bold text-white">Inter & Manrope.</span> Emphasis on high contrast between headers and body text for readability.
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Color Palette</p>
                        <div className="flex gap-3">
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-xl bg-blue-600 mb-1 shadow-lg shadow-blue-900/50"></div>
                                <span className="text-[10px] text-[var(--text-secondary)]">Primary</span>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-xl bg-[#0B0C15] border border-gray-700 mb-1"></div>
                                <span className="text-[10px] text-[var(--text-secondary)]">Deep</span>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-xl bg-white mb-1"></div>
                                <span className="text-[10px] text-[var(--text-secondary)]">Light</span>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-xl bg-slate-700 mb-1"></div>
                                <span className="text-[10px] text-[var(--text-secondary)]">Accent</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Atmosphere</p>
                        <p className="text-sm text-gray-300">
                            Cyber-professional, high-gloss surfaces, and precise alignment.
                        </p>
                    </div>
                </div>
            </section>

            {/* Guardrails */}
            <section className="glass-panel p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                        <Edit2 size={16} />
                    </div>
                    <h3 className="text-lg font-bold">The Guardrails</h3>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="flex items-center gap-2 text-xs font-bold text-green-400 uppercase tracking-wider mb-3">
                            <Check size={12} strokeWidth={4} /> Execution Do's
                        </p>
                        <ul className="space-y-3">
                            {['Use high-contrast monochromatic UI elements', 'Leverage glassmorphism for secondary overlays', 'Keep icons thin (1px stroke) and consistent'].map((item, i) => (
                                <li key={i} className="flex gap-3 text-sm text-gray-300">
                                    <div className="w-5 h-5 rounded-full bg-green-500/10 text-green-500 flex flex-shrink-0 items-center justify-center mt-0.5">
                                        <Check size={12} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-4 border-t border-[var(--glass-border)]">
                        <p className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider mb-3">
                            <X size={12} strokeWidth={4} /> Execution Don'ts
                        </p>
                        <ul className="space-y-3">
                            {['No playful or rounded serif typography', 'Avoid vibrant multi-color gradients', 'Do not use generic stock illustrations'].map((item, i) => (
                                <li key={i} className="flex gap-3 text-sm text-gray-300">
                                    <div className="w-5 h-5 rounded-full bg-red-500/10 text-red-500 flex flex-shrink-0 items-center justify-center mt-0.5">
                                        <X size={12} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

        </div>
    );
}
