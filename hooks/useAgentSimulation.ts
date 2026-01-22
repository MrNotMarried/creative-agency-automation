import { useState, useEffect } from 'react';

export function useAgentSimulation(initialStatus = 'idle', duration = 3000) {
    const [status, setStatus] = useState(initialStatus);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (status === 'processing') {
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setStatus('completed');
                        return 100;
                    }
                    return prev + (100 / (duration / 100)); // increment based on duration
                });
            }, 100);

            return () => clearInterval(interval);
        }
    }, [status, duration]);

    const startSimulation = () => {
        setStatus('processing');
        setProgress(0);
    };

    return { status, progress, startSimulation };
}
