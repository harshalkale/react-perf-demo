// This function simulates a heavy database query or external API call.
async function fetchServerData() {
    await new Promise(resolve => setTimeout(resolve, 5000)); // 5s simulated delay

    return [
        { id: 1, title: 'Optimizing LCP with RSC', status: 'Published' },
        { id: 2, title: 'Understanding Next.js App Router', status: 'Draft' },
        { id: 3, title: 'Streaming Component Renders', status: 'Published' },
        { id: 4, title: 'Zero JavaScript Architecture', status: 'Review' },
    ];
}

// 1. THIS IS A REACT SERVER COMPONENT (RSC)
// It executes ONLY on the server. The client receives raw HTML without shipping this JS block.
export default async function ServerDataLayer() {
    const data = await fetchServerData();

    return (
        <div className="bg-slate-900 border border-emerald-500/30 rounded-xl overflow-hidden mt-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded-bl-lg font-mono">
                RSC Output
            </div>
            <div className="p-4 bg-slate-800/50 border-b border-slate-700">
                <h3 className="text-lg font-bold text-slate-100">Server Data Payload</h3>
                <p className="text-sm text-slate-400">This data was fetched directly on the server without Client-side API calls.</p>
            </div>
            <ul className="divide-y divide-slate-800">
                {data.map(item => (
                    <li key={item.id} className="p-4 hover:bg-slate-800/30 transition-colors flex justify-between items-center">
                        <span className="font-medium text-slate-200">{item.title}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${item.status === 'Published' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                            {item.status}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// The Suspense Fallback
export function ServerDataSkeleton() {
    return (
        <div className="bg-slate-900 border border-slate-700 border-dashed rounded-xl overflow-hidden mt-6 animate-pulse">
            <div className="p-4 bg-slate-800/30 border-b border-slate-800">
                <div className="h-6 w-48 bg-slate-700/50 rounded mb-2" />
                <div className="h-4 w-64 bg-slate-800 rounded" />
            </div>
            <div className="divide-y divide-slate-800/50">
                {[1, 2, 3].map(i => (
                    <div key={i} className="p-4 flex justify-between items-center">
                        <div className="h-5 w-3/4 bg-slate-800 rounded" />
                        <div className="h-6 w-16 bg-slate-800 rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
