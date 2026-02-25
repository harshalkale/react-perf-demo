import Script from 'next/script';
import { CompilerDemo } from '@/components/compiler/CompilerDemo';
import { ReactScanDemo } from '@/components/profiling/ReactScanDemo';

export default function ProfilingPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            {/* Injecting React Scan for this specific page to visualize rendering. */}
            <Script src="https://unpkg.com/react-scan/dist/auto.global.js" strategy="beforeInteractive" />

            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Profiling & Measuring
                    </span>
                </h1>
                <p className="text-lg text-slate-300">
                    Instantly uncover performance bottlenecks visually with <code className="bg-slate-800 px-1 py-0.5 rounded text-fuchsia-300">react-scan</code>.
                </p>
            </div>

            <CompilerDemo />

            <ReactScanDemo />
        </div>
    );
}
