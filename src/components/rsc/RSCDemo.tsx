import { Suspense } from 'react';
import ServerDataLayer, { ServerDataSkeleton } from './ServerDataLayer';
import ClientCounter from './ClientCounter';

export default function RSCDemo() {
    return (
        <div className="glass-panel p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400">Streaming Server Components</h2>
            <p className="text-slate-300 mb-4 text-sm">
                <strong>Test it:</strong> Reload this page. Notice how the Client Component (Cyan box) loads instantly and is completely interactive, while the Server Component (Emerald box) shows a skeleton for 2.5 seconds before streaming in the database result.
            </p>

            <p className="text-slate-300 mb-6 text-sm">
                <strong>Advanced:</strong> Open your browser&apos;s Network tab and look at the initial document response. You&apos;ll see the skeleton HTML, followed by the actual data payload streamed in chunks at the end of the document, without the client ever making a secondary API fetch!
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <h3 className="font-semibold text-slate-200 mb-2 border-b border-slate-700 pb-2">Client Component</h3>
                    <p className="text-xs text-slate-400 mb-4 h-12">
                        Loaded immediately. JS is parsed and hydrated. Try clicking the counter before the server data finishes loading!
                    </p>
                    <ClientCounter />
                </div>

                <div>
                    <h3 className="font-semibold text-slate-200 mb-2 border-b border-slate-700 pb-2">Server Component</h3>
                    <p className="text-xs text-slate-400 mb-4 h-12">
                        Wrapped in a <code>&lt;Suspense&gt;</code> boundary. Simulating a heavy 5s data fetch. Runs strictly on the Node.js server.
                    </p>
                    <Suspense fallback={<ServerDataSkeleton />}>
                        <ServerDataLayer />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
