"use client";

import { useState, useTransition } from 'react';

// Artificial delay component to simulate heavy rendering
const SlowPostFeed = () => {
    let startTime = performance.now();
    // Simulate heavy computation (approx 500ms block)
    while (performance.now() - startTime < 500) {
        // block JS thread
    }

    return (
        <ul className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
                <li key={i} className="p-4 bg-slate-800 rounded-lg">
                    <h4 className="font-bold text-lg">Post Title #{i + 1}</h4>
                    <p className="text-slate-400">Content loaded slowly. This block blocks the main thread.</p>
                </li>
            ))}
        </ul>
    );
};

export const TransitionDemo = () => {
    const [tab, setTab] = useState('about');
    const [isPending, startTransition] = useTransition();

    const handleTabChange = (nextTab: string) => {
        // If it's a slow tab, wrap the state update in a transition
        if (nextTab === 'posts') {
            startTransition(() => {
                setTab(nextTab);
            });
        } else {
            setTab(nextTab);
        }
    };

    return (
        <div className="glass-panel p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400">2. Concurrent Rendering: useTransition</h2>
            <p className="text-slate-300 mb-6 text-sm">
                <strong>Test it:</strong> Switch to &quot;Posts (Slow)&quot;. Because it is wrapped in <code>startTransition</code>, the UI remains highly responsive while it renders in the background. The text will show &quot;Loading...&quot; next to the button while it is pending.
            </p>

            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => handleTabChange('about')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${tab === 'about' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                    About
                </button>
                <button
                    onClick={() => handleTabChange('posts')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${tab === 'posts' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                    Posts (Slow)
                    {isPending && <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />}
                </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 min-h-[300px]">
                {tab === 'about' && (
                    <p className="text-slate-300">Welcome to the about tab! Switching here is fast.</p>
                )}
                {tab === 'posts' && <SlowPostFeed />}
            </div>
        </div>
    );
};
