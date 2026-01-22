import Link from 'next/link';
import { Plus, ChevronRight, PlayCircle, Image as ImageIcon, FileText } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function Home() {
    return (
        <div className="flex min-h-screen bg-[var(--bg-void)]">
            <Sidebar />

            <main className="flex-1 ml-[var(--sidebar-width)] p-8">
                {/* Header */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-2xl font-bold">Dashboard</h2>
                        <p className="text-[var(--text-secondary)]">Welcome back, creative director.</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-[var(--glass-surface)] flex items-center justify-center border border-[var(--glass-border)]">
                        <span className="sr-only">Notifications</span>
                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    </button>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-6 mb-10">
                    <div className="glass-panel p-6 flex flex-col justify-between h-[140px]">
                        <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">Active Projects</p>
                        <div className="text-4xl font-bold">12</div>
                    </div>
                    <div className="glass-panel p-6 flex flex-col justify-between h-[140px]">
                        <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">AI Load</p>
                        <div className="flex items-center gap-2">
                            <span className="text-4xl font-bold">84%</span>
                            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                        </div>
                    </div>
                    <div className="glass-panel p-6 flex flex-col justify-between h-[140px]">
                        <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">Efficiency Gain</p>
                        <div className="text-4xl font-bold text-blue-400">+142h</div>
                    </div>
                </div>

                {/* Main Action */}
                <Link href="/projects/new" className="block mb-10 group">
                    <div className="w-full bg-[var(--primary-accent)] h-[60px] rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 transition-all group-hover:brightness-110 group-hover:scale-[1.01]">
                        <Plus size={24} className="text-white" />
                        <span className="text-white font-bold text-lg">Start New Automation</span>
                    </div>
                </Link>

                {/* Active Campaign */}
                <section className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold">Active Campaign</h3>
                        <button className="text-[var(--primary-accent)] text-sm font-medium">View All</button>
                    </div>

                    <div className="glass-card overflow-hidden">
                        <div className="h-[200px] w-full bg-gradient-to-r from-gray-800 to-gray-900 relative">
                            {/* Placeholder for hero image */}
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
                            <div className="absolute bottom-4 left-4">
                                <span className="px-3 py-1 rounded-full bg-[#2563EB] text-xs font-bold text-white uppercase">High Priority</span>
                            </div>
                        </div>

                        <div className="p-6">
                            <h4 className="text-xl font-bold mb-1">Summer Velocity</h4>
                            <p className="text-[var(--text-secondary)] mb-6">Global AI Creative Deployment</p>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        </div>
                                        <span className="font-medium">Strategy Matrix</span>
                                    </div>
                                    <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">COMPLETED</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full border-2 border-[var(--primary-accent)] flex items-center justify-center p-0.5">
                                            <div className="w-full h-full bg-[var(--primary-accent)] rounded-full animate-pulse"></div>
                                        </div>
                                        <span className="font-medium">Creative Director AI</span>
                                    </div>
                                    <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded">PROCESSING</span>
                                </div>

                                <div className="flex items-center justify-between opacity-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full border border-gray-600"></div>
                                        <span className="font-medium">Asset Generation</span>
                                    </div>
                                    <span className="text-xs font-bold text-gray-500">PENDING</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Link href="/projects/1" className="flex-1 bg-[#2563EB] text-white font-semibold py-3 rounded-lg text-center hover:bg-blue-600 transition-colors">
                                    Open Workspace
                                </Link>
                                <button className="w-12 flex items-center justify-center rounded-lg border border-[var(--glass-border)] hover:bg-[var(--glass-surface-hover)]">
                                    <span className="text-xl pb-2 leading-none">...</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recent Outputs */}
                <section>
                    <h3 className="text-lg font-bold mb-4">Recent Outputs</h3>
                    <div className="space-y-3">
                        <div className="glass-panel p-4 flex items-center justify-between hover:bg-[var(--glass-surface-hover)] cursor-pointer transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-sm">Video Script v4.2</h5>
                                    <p className="text-xs text-[var(--text-secondary)]">14m ago • Summer Campaign</p>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
                        </div>

                        <div className="glass-panel p-4 flex items-center justify-between hover:bg-[var(--glass-surface-hover)] cursor-pointer transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                                    <ImageIcon size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-sm">Social Key Visuals</h5>
                                    <p className="text-xs text-[var(--text-secondary)]">Batch #29 completed • Sprint 4</p>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
