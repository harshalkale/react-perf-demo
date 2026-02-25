"use client";

import { useState } from 'react';

// 2. THIS IS A REACT CLIENT COMPONENT
// It ships JS to the browser and handles user interactions immediately.
export default function ClientCounter() {
    const [count, setCount] = useState(0);

    return (
        <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-6 mt-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 bg-cyan-500/20 text-cyan-400 text-xs px-2 py-1 rounded-bl-lg font-mono">
                Client Component
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">Interactive Client Island</h3>
            <p className="text-sm text-slate-400 mb-4">
                This component hydrates and becomes interactive immediately while the server is still rendering the list! Test it before the list finishes loading.
            </p>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setCount(c => c - 1)}
                    className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 rounded-lg text-xl transition-colors shrink-0 font-mono"
                >
                    -
                </button>
                <div className="text-2xl font-bold font-mono min-w-16 text-center text-cyan-400 bg-slate-800/50 py-1 rounded-lg">
                    {count}
                </div>
                <button
                    onClick={() => setCount(c => c + 1)}
                    className="w-10 h-10 flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 rounded-lg text-xl transition-colors shrink-0 text-white font-mono"
                >
                    +
                </button>
            </div>
        </div>
    );
}
