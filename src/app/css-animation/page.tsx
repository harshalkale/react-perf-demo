import { CSSAnimationDemo } from "@/components/css-animation/CSSAnimationDemo";

export default function CSSAnimationPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-7xl">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        CSS & Animation Performance
                    </span>
                </h1>
                <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                    Browser rendering has three phases: <strong>Layout → Paint → Composite</strong>. Animating the right CSS properties
                    skips the expensive early phases. CSS containment and <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300">content-visibility</code> let
                    the browser skip off-screen work entirely.
                </p>
            </div>

            <CSSAnimationDemo />
        </div>
    );
}
