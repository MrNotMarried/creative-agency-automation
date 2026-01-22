import { Copy, Share2, Download, Send } from 'lucide-react';

export default function PromptView() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Filters */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {['All', 'Hero', 'Detail', 'Environment', 'Negative Space'].map((filter, i) => (
                    <button
                        key={filter}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-white text-black' : 'bg-[var(--glass-surface)] border border-[var(--glass-border)] text-[var(--text-secondary)] hover:bg-[var(--glass-surface-hover)]'}`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Main Card */}
            <div className="glass-card overflow-hidden">
                <div className="relative h-[400px] w-full bg-gray-900 group">
                    {/* Placeholder for watch image */}
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=2699&auto=format&fit=crop')] bg-cover bg-center"></div>
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                        Active
                    </div>
                </div>

                <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Main Hero - Cinematic</h3>
                            <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                                A high-end cinematic product shot of a luxury watch, dramatic rim lighting, deep shadows, 8k resolution, photorealistic, floating on dark liquid surface.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-2 mb-8">
                        <span className="px-2 py-1 bg-[var(--glass-surface)] border border-[var(--glass-border)] rounded text-xs text-[var(--text-secondary)]">AR 16:9</span>
                        <span className="px-2 py-1 bg-[var(--glass-surface)] border border-[var(--glass-border)] rounded text-xs text-[var(--text-secondary)]">V6.0</span>
                        <span className="px-2 py-1 bg-[var(--glass-surface)] border border-[var(--glass-border)] rounded text-xs text-[var(--text-secondary)]">Stylize: 250</span>
                    </div>

                    <div className="bg-[#0F111A] rounded-xl p-4 mb-6 border border-gray-800">
                        <div className="flex justify-between items-center cursor-pointer">
                            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">JSON Prompt Data</span>
                            <div className="w-4 h-4 text-blue-400">▼</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="flex-1 bg-[#2563EB] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors">
                            <Copy size={18} />
                            Copy Prompt
                        </button>
                        <button className="w-12 h-12 flex items-center justify-center rounded-lg border border-[var(--glass-border)] hover:bg-[var(--glass-surface-hover)]">
                            <Share2 size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Secondary Card */}
            <div className="glass-card overflow-hidden">
                <div className="relative h-[300px] w-full bg-gray-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619176393527-31215b244799?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"></div>
                </div>
                <div className="p-8">
                    <h3 className="text-xl font-bold mb-2">Macro - Dial Texture</h3>
                    <p className="text-[var(--text-secondary)] mb-6">
                        Extreme macro close-up of sapphire crystal texture, focus on mechanical gears, soft bokeh background, silver reflections, studio lighting.
                    </p>
                    <button className="w-full bg-[#2563EB] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors">
                        <Copy size={18} />
                        Copy Prompt
                    </button>
                </div>
            </div>

            {/* Export Actions */}
            <div className="flex gap-4 pt-8 border-t border-[var(--glass-border)]">
                <button className="flex-1 bg-[var(--glass-surface)] hover:bg-[var(--glass-surface-hover)] border border-[var(--glass-border)] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <Download size={20} />
                    Export All
                </button>
                <button className="flex-1 bg-[#2563EB] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-colors shadow-lg shadow-blue-500/20">
                    <Send size={20} />
                    Push to CRM
                </button>
            </div>

        </div>
    );
}
