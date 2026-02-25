"use client";

import { useRef, useState } from 'react';

function CompilerChild() {
    const renderCount = useRef(0);
    renderCount.current++;

    return (
        <div className="p-3 bg-emerald-900/40 border border-emerald-500/50 rounded-lg mt-3">
            <p className="text-xs text-emerald-200 font-medium mb-1">
                Does NOT re-render when typing in parent, thanks to Compiler!
            </p>
            <p className="text-xs text-slate-400">
                Render count: <span suppressHydrationWarning className="text-emerald-300 font-mono">{renderCount.current}</span>
            </p>
        </div>
    );
}

export default function WithCompiler() {
    const [text, setText] = useState("");

    return (
        <div className="p-4 bg-emerald-900/40 border border-emerald-500/50 rounded-xl">
            <p className="text-emerald-300 font-medium mb-3">WithCompiler</p>
            <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Type here — child stays frozen"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <CompilerChild />
        </div>
    );
}
