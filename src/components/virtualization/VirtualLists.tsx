"use client";

import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

// Generate 10,000 mock list items
const ALL_ITEMS = Array.from({ length: 10_000 }, (_, i) => ({
    id: i + 1,
    title: `List Item #${i + 1}`,
    description: `This is the description for item ${i + 1}. It contains some details.`,
    badge: i % 3 === 0 ? 'Featured' : i % 5 === 0 ? 'New' : null,
}));

// ============================================================
// UNOPTIMIZED: Renders ALL 10,000 items into the DOM at once
// ============================================================
export const UnvirtualizedList = () => {
    return (
        <div>
            <div className="mb-3 p-3 bg-red-900/30 border border-red-700/50 rounded-lg">
                <p className="text-red-300 text-xs font-mono">❌ DOM nodes: <strong>10,000</strong> — All rendered at once</p>
            </div>
            <div className="h-[500px] overflow-y-auto border border-red-500/30 rounded-xl bg-slate-900 custom-scrollbar">
                {ALL_ITEMS.map(item => (
                    <div
                        key={item.id}
                        className="flex items-center gap-3 px-4 py-3 border-b border-slate-800 hover:bg-slate-800/50 transition-colors"
                    >
                        <span className="text-slate-500 font-mono text-xs w-10 shrink-0">#{item.id}</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-slate-200 text-sm font-medium truncate">{item.title}</p>
                            <p className="text-slate-500 text-xs truncate">{item.description}</p>
                        </div>
                        {item.badge && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-400 shrink-0">
                                {item.badge}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// ============================================================
// OPTIMIZED: Uses TanStack Virtual — only renders ~10-15 items
// ============================================================
export const VirtualizedList = () => {
    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: ALL_ITEMS.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 60, // estimated row height in px
        overscan: 5, // extra items to render above/below viewport
    });

    const virtualItems = rowVirtualizer.getVirtualItems();

    return (
        <div>
            <div className="mb-3 p-3 bg-emerald-900/30 border border-emerald-700/50 rounded-lg">
                <p className="text-emerald-300 text-xs font-mono">
                    ✅ DOM nodes: <strong>~{virtualItems.length}</strong> — Only the visible rows
                </p>
            </div>
            <div
                ref={parentRef}
                className="h-[500px] overflow-y-auto border border-emerald-500/30 rounded-xl bg-slate-900 custom-scrollbar relative"
            >
                {/* Total scrollable height to keep the scrollbar accurate */}
                <div style={{ height: rowVirtualizer.getTotalSize() }} className="w-full relative">
                    {/* Only the visible items are rendered */}
                    {virtualItems.map(virtualItem => {
                        const item = ALL_ITEMS[virtualItem.index];
                        return (
                            <div
                                key={virtualItem.key}
                                data-index={virtualItem.index}
                                ref={rowVirtualizer.measureElement}
                                className="absolute w-full flex items-center gap-3 px-4 py-3 border-b border-slate-800 hover:bg-slate-800/50 transition-colors"
                                style={{ top: `${virtualItem.start}px` }}
                            >
                                <span className="text-slate-500 font-mono text-xs w-10 shrink-0">#{item.id}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-slate-200 text-sm font-medium truncate">{item.title}</p>
                                    <p className="text-slate-500 text-xs truncate">{item.description}</p>
                                </div>
                                {item.badge && (
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-400 shrink-0">
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
