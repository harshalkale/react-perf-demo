"use client";

import { useState, useEffect } from 'react';

// A "heavy" dashboard widget.
// Because it's not wrapped in React.memo (and the compiler is disabled),
// it will re-render every time the parent component re-renders.
const DashboardWidget = ({ id, currentTick }: { id: number, currentTick: number }) => {
    // Artificial slight delay to simulate complex rendering (pure)
    let temp = 0;
    for (let i = 0; i < 500000; i++) {
        temp += i;
    }

    // Deterministic pseudo-random number based on props
    const fakePrice = ((id * 13.37 + currentTick * 4.2) % 100).toFixed(2);

    return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex flex-col justify-center items-center h-24">
            <span className="text-slate-400 text-xs font-mono mb-1">DATA NODE #{id}</span>
            <span className="text-emerald-400 text-lg font-bold">
                ${fakePrice}
            </span>
            <span className="text-xs text-slate-500 mt-1 opacity-50">Pulse: {currentTick}</span>
            <span className="hidden">{temp}</span>
        </div>
    );
};

export const ReactScanDemo = () => {
    const [tick, setTick] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRunning) {
            // Unoptimized high-frequency data feed (every 500ms)
            interval = setInterval(() => {
                setTick(t => t + 1);
            }, 500);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    return (
        <div className="glass-panel p-6 mb-8 relative">
            <div className="absolute top-0 right-0 bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded-bl-lg font-mono border-b border-l border-purple-500/30">
                PROFILING
            </div>

            <h2 className="text-2xl font-bold mb-2 text-emerald-400">Profiling with React Scan</h2>
            <p className="text-slate-300 mb-6 text-sm">
                <strong>Test it:</strong> We have injected <code className="bg-slate-800 px-1 rounded">react-scan</code> onto this page.
                Click &quot;Start Data Feed&quot; below. The parent component will receive a state update every 500ms.
                Because this legacy codebase is completely unoptimized, you will see the React Scan canvas light up and highlight
                <strong>every single node in the grid</strong> in purple/red, proving they are all wasting render cycles.
            </p>

            <div className="flex items-center gap-4 mb-6 p-4 border border-slate-700 bg-slate-800/50 rounded-xl">
                <button
                    onClick={() => setIsRunning(!isRunning)}
                    className={`px-6 py-2 rounded-lg font-bold transition-all shadow-lg ${isRunning
                        ? 'bg-red-600 hover:bg-red-500 text-white animate-pulse'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-emerald-50'
                        }`}
                >
                    {isRunning ? "Stop Data Feed" : "Start Data Feed"}
                </button>
                <div className="text-slate-300 font-mono text-sm border-l border-slate-700 pl-4">
                    Global Tick: <span className="text-white font-bold">{tick}</span>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                {Array.from({ length: 96 }).map((_, i) => (
                    <DashboardWidget key={i} id={i} currentTick={tick} />
                ))}
            </div>
        </div>
    );
};
