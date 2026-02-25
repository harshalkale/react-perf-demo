import { CompilerDemo } from "@/components/compiler/CompilerDemo";

export default function CompilerPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">

            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        React Compiler
                    </span>
                </h1>
                <p className="text-lg text-slate-300">
                    Automatic memoization without <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300">useMemo</code> or <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300">useCallback</code>.
                </p>
            </div>

            <CompilerDemo />
        </div>
    );
}
