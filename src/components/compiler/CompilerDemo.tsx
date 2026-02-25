"use client";

import WithCompiler from './WithCompiler';
import WithoutCompiler from './WithoutCompiler';

// === DEMO 2: React Compiler ===

export const CompilerDemo = () => {
    return (
        <div className="glass-panel p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400">React Compiler in Action</h2>
            <p className="text-slate-300 mb-4 text-sm">
                <strong>Test it:</strong> Type in each input below and watch the child render counts.
                Turn on &quot;Highlight updates when components render&quot; in React DevTools for a visual diff.
            </p>
            <ul className="list-disc pl-5 text-sm mb-6 text-slate-400">
                <li>
                    <code>WithCompiler</code> — the React Compiler stabilises
                    the child&apos;s JSX reference, so it bails out and its render count stays frozen.
                </li>
                <li>
                    <code>WithoutCompiler</code> uses <code>&quot;use no memo&quot;</code> — no memoisation occurs,
                    so the child re-renders on every keystroke.
                </li>
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <WithCompiler />
                <WithoutCompiler />
            </div>

            <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <h4 className="font-semibold text-emerald-400 mb-2">Code Breakdown:</h4>
                <pre className="text-xs text-slate-300 overflow-x-auto">
                    {`// WithCompiler.tsx — compiler optimises this component
export default function WithCompiler() {
    const [text, setText] = useState("");
    return <... > <CompilerChild /> </...>;
    //           ↑ child JSX ref is stable → React bails out
}

// WithoutCompiler.tsx — compiler skips this component
export default function WithoutCompiler() {
    "use no memo"; // React Compiler ignores this component
    const [text, setText] = useState("");
    return <... > <NoCompilerChild /> </...>;
    //           ↑ no memoisation → child re-renders every time
}`}
                </pre>
            </div>
        </div>
    );
};
