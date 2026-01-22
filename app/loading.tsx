export default function Loading() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-void)]">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
                <p className="text-[var(--text-secondary)] animate-pulse">Initializing Agent...</p>
            </div>
        </div>
    );
}
