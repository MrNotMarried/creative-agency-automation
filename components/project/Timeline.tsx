import { CheckCircle2, Circle, Clock } from 'lucide-react';

const stages = [
    { id: 'strategy', label: 'Discovery', status: 'completed' },
    { id: 'direction', label: 'Direction', status: 'active' },
    { id: 'script', label: 'Assets', status: 'pending' },
    { id: 'review', label: 'Review', status: 'pending' },
];

export default function Timeline({ currentStage }: { currentStage: string }) {
    return (
        <div className="flex items-center justify-between max-w-2xl mx-auto mb-8 px-4">
            {stages.map((stage, index) => {
                const isActive = stage.id === currentStage;
                const isCompleted = stages.indexOf(stage) < stages.findIndex(s => s.id === currentStage);

                return (
                    <div key={stage.id} className="flex flex-col items-center gap-2 relative z-10">
                        <div className={`
              w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all
              ${isActive ? 'bg-blue-600 border-blue-600 text-white' :
                                isCompleted ? 'bg-green-500 border-green-500 text-white' :
                                    'bg-[var(--bg-void)] border-gray-700 text-gray-500'}
            `}>
                            {isCompleted ? <CheckCircle2 size={16} /> :
                                isActive ? <Circle size={12} fill="currentColor" /> :
                                    <Circle size={16} />}
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-blue-400' : 'text-[var(--text-tertiary)]'}`}>
                            {stage.label}
                        </span>
                    </div>
                );
            })}
            {/* Progress Line */}
            <div className="absolute top-[86px] left-0 w-full h-[2px] bg-gray-800 -z-0"></div>
            {/* Note: Absolute positioning for line would need container adjustment. usage of simple flex gap is easier for now without line connecting logic */}
        </div>
    );
}
