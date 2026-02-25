import RSCDemo from "@/components/rsc/RSCDemo";

export default function RSCPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        React Server Components
                    </span>
                </h1>
                <p className="text-lg text-slate-300">
                    Zero-bundle payloads and Streaming SSR via <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300">Suspense</code>.
                </p>
            </div>

            <RSCDemo />
        </div>
    );
}
