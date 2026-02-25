import { UnvirtualizedList, VirtualizedList } from "@/components/virtualization/VirtualLists";

export default function VirtualizationPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-7xl">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        List Virtualization
                    </span>
                </h1>
                <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                    Virtualizing 10,000 items with <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300">@tanstack/react-virtual</code>. Rendering only the visible viewport rows means the DOM stays tiny no matter how large the dataset grows.
                </p>
            </div>

            <div className="glass-panel p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4 text-emerald-400">5. TanStack Virtual — Side-by-Side</h2>
                <p className="text-slate-300 mb-2 text-sm">
                    <strong>Test it:</strong> Scroll through both lists below — both contain <strong>10,000 items</strong>. Notice:
                </p>
                <ul className="list-disc pl-5 text-sm text-slate-400 mb-6 space-y-1">
                    <li>The <span className="text-red-400">left list</span> stutters on initial load as the browser paints <strong>all 10,000 DOM nodes</strong> at once.</li>
                    <li>The <span className="text-emerald-400">right list</span> loads instantly, scrolls at <strong>60 FPS</strong>, and shows only ~15 DOM nodes at any given time.</li>
                    <li><strong>Advanced:</strong> Open Chrome DevTools &gt; Elements. As you scroll the right list, watch the rendered rows snap in and out of the DOM in real time.</li>
                </ul>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                            ❌ Unvirtualized <span className="text-slate-500 font-normal text-sm">(10k DOM nodes)</span>
                        </h3>
                        <UnvirtualizedList />
                    </div>
                    <div>
                        <h3 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                            ✅ Virtualized <span className="text-slate-500 font-normal text-sm">(TanStack Virtual)</span>
                        </h3>
                        <VirtualizedList />
                    </div>
                </div>
            </div>
        </div>
    );
}
