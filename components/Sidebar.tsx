import { Home, PlusCircle, LayoutGrid, Settings, Activity } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 h-full w-[280px] bg-[var(--bg-sidebar)] border-r border-[var(--glass-border)] p-6 flex flex-col z-50">
            <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500"></div>
                <h1 className="text-xl font-bold tracking-tight">Agency AI</h1>
            </div>

            <nav className="flex-1 space-y-2">
                <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--primary-accent)] text-white font-medium shadow-lg shadow-blue-900/20">
                    <LayoutGrid size={20} />
                    <span>Dashboard</span>
                </Link>
                <Link href="/insights" className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--glass-surface-hover)] transition-colors">
                    <Activity size={20} />
                    <span>Insights</span>
                </Link>
                <Link href="/workflows" className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--glass-surface-hover)] transition-colors">
                    <Settings size={20} />
                    <span>Workflows</span>
                </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-[var(--glass-border)]">
                <div className="flex items-center gap-3 px-4 py-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                    <div>
                        <p className="text-sm font-medium">Admin User</p>
                        <p className="text-xs text-[var(--text-secondary)]">Pro Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
