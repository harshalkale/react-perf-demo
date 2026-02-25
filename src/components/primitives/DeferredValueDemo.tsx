"use client";

import { useState, useDeferredValue, useMemo, memo } from 'react';

// Pre-generate a large list so it doesn't happen on render
const LARGE_LIST = Array.from({ length: 15000 }, (_, i) => `Item number ${i + 1}`);

// Extracted slow component so we can memoize it.
const HeavyList = memo(({ text }: { text: string }) => {
    const items = useMemo(() => {
        // Artificial slowdown if needed, but 15k items rendering is already slow.
        return LARGE_LIST.filter(item => item.toLowerCase().includes(text.toLowerCase()));
    }, [text]);

    return (
        <ul className="h-[200px] overflow-y-auto bg-slate-900 border border-slate-700 rounded-lg p-2">
            {items.map((item, i) => (
                <li key={i} className="py-1 border-b border-slate-800 text-slate-300 font-mono text-sm last:border-0">
                    {item}
                </li>
            ))}
            {items.length === 0 && <p className="p-4 text-slate-500">No items found.</p>}
        </ul>
    );
});

HeavyList.displayName = 'HeavyList';

export const DeferredValueDemo = () => {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);

    const isStale = query !== deferredQuery;

    return (
        <div className="glass-panel p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400">3. useDeferredValue & useMemo</h2>
            <p className="text-slate-300 mb-6 text-sm">
                <strong>Test it:</strong> Type fast into the search box. The input stays responsive without missing keystrokes.
                The list below (rendering 15,000 items) will update when the main thread has free time. When the list is stale compared to your input, it fades out slightly.
            </p>

            <div className="mb-6">
                <label htmlFor="search" className="block text-sm font-medium text-slate-400 mb-2">
                    Search Large List (15k items)
                </label>
                <input
                    id="search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type to filter quickly..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors placeholder-slate-500"
                />
            </div>

            <div className={`transition-opacity duration-300 ${isStale ? 'opacity-50' : 'opacity-100'}`}>
                <HeavyList text={deferredQuery} />
            </div>
        </div>
    );
};
