"use client";
// Tell React Compiler to ignore this file so we can demonstrate manual memoization
"use no memo";

import { memo, useState, useCallback, useMemo, useTransition, useDeferredValue } from 'react';

// === DEMO 1: React.memo & useCallback ===
const UnoptimizedChild = ({ onClick }: { onClick: () => void }) => {
    return (
        <div className="p-4 bg-red-900/40 border border-red-500/50 rounded-xl mt-4">
            <p className="text-red-300 font-medium mb-2">Unoptimized Child Component</p>
            <button onClick={onClick} className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm text-white transition-colors">
                Click Me (Child)
            </button>
            <p className="text-xs text-red-200 mt-2 opacity-80">Renders every time parent state changes.</p>
        </div>
    );
};

const OptimizedChild = memo(({ onClick }: { onClick: () => void }) => {
    return (
        <div className="p-4 bg-emerald-900/40 border border-emerald-500/50 rounded-xl mt-4">
            <p className="text-emerald-300 font-medium mb-2">Optimized Child Component (React.memo)</p>
            <button onClick={onClick} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-sm text-white transition-colors">
                Click Me (Child)
            </button>
            <p className="text-xs text-emerald-200 mt-2 opacity-80">Renders ONLY when props change.</p>
        </div>
    );
});

export const MemoDemo = () => {
    const [parentCount, setParentCount] = useState(0);
    const [inputValue, setInputValue] = useState("");

    // Unoptimized callback: A new reference is created every render
    const unoptimizedClick = () => setParentCount(c => c + 1);

    // Optimized callback: Reference remains the same between renders
    const optimizedClick = useCallback(() => setParentCount(c => c + 1), []);

    return (
        <div className="glass-panel p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400">1. React.memo & useCallback</h2>
            <p className="text-slate-300 mb-6 text-sm">
                <strong>Test it:</strong> Enable &quot;Highlight updates when components render&quot; in React DevTools. Type in the input or click the button below. Watch the red component flash, while the green one stays still.
            </p>

            <div className="flex items-center gap-4 mb-4">
                <button
                    onClick={() => setParentCount(c => c + 1)}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg shrink-0"
                >
                    Increment Parent ({parentCount})
                </button>
                <input
                    type="text"
                    value={inputValue}
                    placeholder="Type to trigger parent render..."
                    className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 flex-grow focus:outline-none focus:border-emerald-500 transition-colors"
                    onChange={(e) => setInputValue(e.target.value)} // Forces render
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <UnoptimizedChild onClick={unoptimizedClick} />
                <OptimizedChild onClick={optimizedClick} />
            </div>
        </div>
    );
};
