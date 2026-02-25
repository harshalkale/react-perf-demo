"use client";

import { useRef, useState } from 'react';

function NoCompilerChild() {
    "use no memo"; // Tell React Compiler to ignore this component so we can demonstrate unoptimized behavior

    const renderCount = useRef(0);
    renderCount.current++;

    return (
        <div className="p-3 bg-red-900/40 border border-red-500/50 rounded-lg mt-3">
            <p className="text-xs text-red-200 font-medium mb-1">
                Re-renders on every parent keystroke!
            </p>
            <p className="text-xs text-slate-400">
                Render count: <span suppressHydrationWarning className="text-red-300 font-mono">{renderCount.current}</span>
            </p>
        </div>
    );
}

export default function WithoutCompiler() {
    "use no memo"; // Tell React Compiler to ignore this component so we can demonstrate unoptimized behavior

    const [text, setText] = useState("");

    return (
        <div className="p-4 bg-red-900/40 border border-red-500/50 rounded-xl">
            <p className="text-red-300 font-medium mb-3">WithoutCompiler</p>
            <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Type here — child re-renders each time"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
            />
            <NoCompilerChild />
        </div>
    );
}
