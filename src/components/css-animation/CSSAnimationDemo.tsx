"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── Section A: GPU vs CPU Animation ─────────────────────────────────────────

function GPUvsCPUDemo() {
    const [speed, setSpeed] = useState<"slow" | "medium" | "fast">("medium");
    const [isRunning, setIsRunning] = useState(true);

    const durationMap = { slow: "3s", medium: "1.2s", fast: "0.35s" };
    const duration = durationMap[speed];

    const animStyle = isRunning ? {} : { animationPlayState: "paused" as const };

    return (
        <div className="glass-panel p-6 mb-6">
            <h2 className="text-2xl font-bold mb-2 text-emerald-400">A. GPU Compositor vs CPU Layout Animations</h2>
            <p className="text-sm text-slate-300 mb-1">
                <strong>What to look for:</strong> Both boxes slide left and right continuously. Open Chrome DevTools{" "}
                <strong>Performance</strong> panel → record → stop → look for <strong>Paint</strong> and{" "}
                <strong>Layout</strong> events in the flame chart.
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-400 mb-6 space-y-1">
                <li>
                    The <span className="text-emerald-400">GPU box</span> animates via{" "}
                    <code className="bg-slate-800 px-1 rounded">transform: translateX()</code> — runs entirely on the{" "}
                    <strong>compositor thread</strong>. Zero Layout, zero Paint events.
                </li>
                <li>
                    The <span className="text-red-400">CPU box</span> animates via{" "}
                    <code className="bg-slate-800 px-1 rounded">margin-left</code> — forces{" "}
                    <strong>Layout + Paint on every frame</strong>, eating main thread time.
                </li>
                <li>
                    At <em>fast</em> speed, the CPU animation may jank on lower-end hardware while the GPU animation stays smooth.
                </li>
            </ul>

            {/* Controls */}
            <div className="flex items-center gap-4 mb-8 flex-wrap">
                <div className="flex gap-2">
                    {(["slow", "medium", "fast"] as const).map((s) => (
                        <button
                            key={s}
                            onClick={() => setSpeed(s)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${speed === s
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-700 hover:bg-slate-600 text-slate-300"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => setIsRunning((r) => !r)}
                    className="px-4 py-1.5 rounded-lg text-sm bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
                >
                    {isRunning ? "⏸ Pause" : "▶ Resume"}
                </button>
                <span className="text-xs text-slate-500 ml-auto font-mono">duration: {duration}</span>
            </div>

            {/* Animation stage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* GPU */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-emerald-400 font-semibold text-sm">✅ GPU Compositor</span>
                        <code className="text-xs bg-slate-800 px-2 py-0.5 rounded text-emerald-300">transform: translateX()</code>
                    </div>
                    <div className="relative bg-slate-900 border border-emerald-500/30 rounded-xl h-24 overflow-hidden flex items-center px-4">
                        <div
                            className="animation-track-gpu w-16 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-900/50 flex items-center justify-center text-xs font-bold text-white"
                            style={{
                                animationDuration: duration,
                                ...animStyle,
                            }}
                        >
                            GPU
                        </div>
                    </div>
                    <div className="mt-3 p-3 bg-emerald-950/30 border border-emerald-700/30 rounded-lg">
                        <table className="w-full text-xs">
                            <tbody className="space-y-1">
                                <tr><td className="text-slate-400 py-0.5">Layout triggered</td><td className="text-emerald-400 font-mono text-right">Never</td></tr>
                                <tr><td className="text-slate-400 py-0.5">Paint triggered</td><td className="text-emerald-400 font-mono text-right">Never</td></tr>
                                <tr><td className="text-slate-400 py-0.5">Thread</td><td className="text-emerald-400 font-mono text-right">Compositor</td></tr>
                                <tr><td className="text-slate-400 py-0.5">FPS impact</td><td className="text-emerald-400 font-mono text-right">+20–30 FPS</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* CPU */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-red-400 font-semibold text-sm">❌ CPU Bound</span>
                        <code className="text-xs bg-slate-800 px-2 py-0.5 rounded text-red-300">margin-left</code>
                    </div>
                    <div className="relative bg-slate-900 border border-red-500/30 rounded-xl h-24 overflow-hidden flex items-center">
                        <div
                            className="animation-track-cpu w-16 h-12 rounded-lg bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-900/50 flex items-center justify-center text-xs font-bold text-white"
                            style={{
                                animationDuration: duration,
                                ...animStyle,
                            }}
                        >
                            CPU
                        </div>
                    </div>
                    <div className="mt-3 p-3 bg-red-950/30 border border-red-700/30 rounded-lg">
                        <table className="w-full text-xs">
                            <tbody>
                                <tr><td className="text-slate-400 py-0.5">Layout triggered</td><td className="text-red-400 font-mono text-right">Every frame</td></tr>
                                <tr><td className="text-slate-400 py-0.5">Paint triggered</td><td className="text-red-400 font-mono text-right">Every frame</td></tr>
                                <tr><td className="text-slate-400 py-0.5">Thread</td><td className="text-red-400 font-mono text-right">Main thread</td></tr>
                                <tr><td className="text-slate-400 py-0.5">FPS impact</td><td className="text-red-400 font-mono text-right">Expensive</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Property reference */}
            <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <h4 className="font-semibold text-slate-200 mb-3 text-sm">Quick Reference: Safe vs Expensive Properties</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { label: "transform", safe: true, note: "translate, scale, rotate" },
                        { label: "opacity", safe: true, note: "fade in/out" },
                        { label: "filter", safe: true, note: "blur, brightness" },
                        { label: "will-change", safe: true, note: "promotes to GPU layer" },
                        { label: "margin / padding", safe: false, note: "triggers Layout" },
                        { label: "width / height", safe: false, note: "triggers Layout" },
                        { label: "top / left", safe: false, note: "triggers Layout (use transform)" },
                        { label: "background-color", safe: false, note: "triggers Paint" },
                    ].map((p) => (
                        <div
                            key={p.label}
                            className={`px-3 py-2 rounded-lg text-xs border ${p.safe
                                ? "border-emerald-700/40 bg-emerald-950/20"
                                : "border-red-700/40 bg-red-950/20"
                                }`}
                        >
                            <code className={`font-mono block mb-1 ${p.safe ? "text-emerald-300" : "text-red-300"}`}>
                                {p.safe ? "✅ " : "❌ "}{p.label}
                            </code>
                            <span className="text-slate-500">{p.note}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 p-3 bg-slate-800/40 rounded-lg border border-slate-700 text-xs text-slate-400">
                <strong className="text-slate-300">DevTools tip:</strong> Open Chrome DevTools → Performance → enable <em>&quot;Enable advanced rendering instrumentation (slow)&quot;</em> →
                record → look for green <strong>Composite Layers</strong> bars (good) vs red <strong>Layout</strong>/<strong>Paint</strong> bars (expensive) in the flame chart.
            </div>
        </div>
    );
}

// ─── Section B: CSS Containment ───────────────────────────────────────────────

const CONTAIN_CARDS = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    label: `Card ${i + 1}`,
    value: Math.floor(Math.random() * 1000),
}));

function CSSContainmentDemo() {
    const [activeId, setActiveId] = useState<number | null>(null);
    const [containEnabled, setContainEnabled] = useState(true);
    const [flashCount, setFlashCount] = useState(0);

    const triggerUpdate = () => {
        const randomId = Math.floor(Math.random() * CONTAIN_CARDS.length);
        setActiveId(randomId);
        setFlashCount((c) => c + 1);
        setTimeout(() => setActiveId(null), 800);
    };

    return (
        <div className="glass-panel p-6 mb-6">
            <h2 className="text-2xl font-bold mb-2 text-emerald-400">B. CSS Containment</h2>
            <p className="text-sm text-slate-300 mb-1">
                The <code className="bg-slate-800 px-1 rounded">contain</code> property tells the browser that an element&apos;s subtree
                is <strong>independent from the rest of the page</strong>. When one card changes, the browser only recalculates
                layout for that card&apos;s subtree — not the entire document.
            </p>
            <p className="text-sm text-slate-400 mb-5">
                Click <em>&quot;Trigger update&quot;</em> to highlight a random card. With{" "}
                <code className="bg-slate-800 px-1 rounded">contain</code> enabled, Chrome DevTools Paint Flashing
                shows only the changed card repainting. Without it, the whole grid may repaint.
            </p>

            <div className="flex items-center gap-4 mb-6 flex-wrap">
                <button
                    onClick={triggerUpdate}
                    className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
                >
                    Trigger update (random card)
                </button>
                <label className="flex items-center gap-2 cursor-pointer">
                    <div
                        onClick={() => setContainEnabled((e) => !e)}
                        className={`w-10 h-6 rounded-full transition-colors relative ${containEnabled ? "bg-emerald-600" : "bg-slate-600"}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${containEnabled ? "translate-x-5" : "translate-x-1"}`} />
                    </div>
                    <span className="text-sm text-slate-300">
                        <code className="bg-slate-800 px-1 rounded">contain: layout style paint</code>{" "}
                        <span className={containEnabled ? "text-emerald-400" : "text-red-400"}>
                            {containEnabled ? "ON" : "OFF"}
                        </span>
                    </span>
                </label>
                <span className="ml-auto text-xs text-slate-500 font-mono">Updates triggered: {flashCount}</span>
            </div>

            {/* Current CSS applied */}
            <div className="mb-4 p-3 bg-slate-900/60 border border-slate-700 rounded-lg text-xs font-mono">
                <span className="text-slate-500">.card {"{"} </span>
                {containEnabled ? (
                    <span className="text-emerald-300">contain: layout style paint;</span>
                ) : (
                    <span className="text-red-300 line-through opacity-60">contain: layout style paint;</span>
                )}
                <span className="text-slate-500"> {"}"}</span>
            </div>

            {/* Card grid */}
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2">
                {CONTAIN_CARDS.map((card) => (
                    <div
                        key={card.id}
                        style={containEnabled ? { contain: "layout style paint" } : {}}
                        className={`p-3 rounded-lg border text-center text-xs transition-all duration-300 ${activeId === card.id
                            ? "border-amber-400 bg-amber-400/20 scale-105 shadow-lg shadow-amber-900/40"
                            : "border-slate-700 bg-slate-800/60 hover:border-slate-600"
                            }`}
                    >
                        <p className="text-slate-400 text-[10px] mb-1">{card.label}</p>
                        <p className={`font-bold ${activeId === card.id ? "text-amber-300" : "text-slate-200"}`}>
                            {activeId === card.id ? Math.floor(Math.random() * 1000) : card.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {[
                    { prop: "contain: layout", desc: "Isolates layout — changes inside can't affect layout outside." },
                    { prop: "contain: paint", desc: "Clips children to the element's border box. Descendants can't be painted outside." },
                    { prop: "contain: style", desc: "Scopes CSS counters and quotes. Changes to pseudo-elements don't leak out." },
                ].map((item) => (
                    <div key={item.prop} className="bg-slate-800/40 border border-slate-700 rounded-lg p-3">
                        <code className="text-emerald-300 block mb-1">{item.prop}</code>
                        <p className="text-slate-400">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── Section C: content-visibility: auto ─────────────────────────────────────

const CV_CARDS = Array.from({ length: 120 }, (_, i) => ({
    id: i,
    title: `Article ${i + 1}: ${["React Performance", "CSS Optimization", "Bundle Analysis", "Web Vitals", "Streaming SSR"][i % 5]}`,
    excerpt: `This is a rich content card that would normally force the browser to layout and paint all ${i + 1} cards on page load, even the ones far below the fold...`,
    tags: ["React", "CSS", "Performance"].slice(0, (i % 3) + 1),
    readTime: `${2 + (i % 8)} min`,
}));

function ContentVisibilityDemo() {
    const [cvEnabled, setCvEnabled] = useState(false);
    const [visibleCount, setVisibleCount] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    const setupObserver = useCallback(() => {
        if (observerRef.current) observerRef.current.disconnect();
        setVisibleCount(0);

        const seen = new Set<string>();
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        seen.add(entry.target.getAttribute("data-card-id") ?? "");
                        setVisibleCount(seen.size);
                    }
                });
            },
            { root: containerRef.current, threshold: 0.1 }
        );

        const cards = containerRef.current?.querySelectorAll("[data-card-id]");
        cards?.forEach((card) => observerRef.current!.observe(card));
    }, []);

    useEffect(() => {
        setupObserver();
        return () => observerRef.current?.disconnect();
    }, [cvEnabled, setupObserver]);

    return (
        <div className="glass-panel p-6 mb-6">
            <h2 className="text-2xl font-bold mb-2 text-emerald-400">C. content-visibility: auto</h2>
            <p className="text-sm text-slate-300 mb-1">
                <code className="bg-slate-800 px-1 rounded">content-visibility: auto</code> tells the browser to{" "}
                <strong>skip layout and painting</strong> for elements outside the viewport entirely — rendering them
                just-in-time as they approach the scroll position.
            </p>
            <p className="text-sm text-slate-400 mb-5">
                Below are <strong>120 rich content cards</strong>. Toggle <code className="bg-slate-800 px-1 rounded">content-visibility</code> and
                scroll to see how many cards have been &quot;loaded&quot; (entered viewport). The counter resets on toggle.
                Real-world impact: <strong>~40% reduction in rendering time</strong> for long pages.
            </p>

            <div className="flex items-center gap-4 mb-4 flex-wrap">
                <label className="flex items-center gap-2 cursor-pointer">
                    <div
                        onClick={() => setCvEnabled((e) => !e)}
                        className={`w-10 h-6 rounded-full transition-colors relative ${cvEnabled ? "bg-emerald-600" : "bg-slate-600"}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${cvEnabled ? "translate-x-5" : "translate-x-1"}`} />
                    </div>
                    <span className="text-sm text-slate-300">
                        <code className="bg-slate-800 px-1 rounded">content-visibility: auto</code>{" "}
                        <span className={cvEnabled ? "text-emerald-400" : "text-slate-500"}>
                            {cvEnabled ? "ON — cards below fold are skipped" : "OFF — all 120 cards painted on load"}
                        </span>
                    </span>
                </label>

                <div className="ml-auto flex items-center gap-3 text-sm font-mono">
                    <span className="text-slate-400">Cards entered viewport:</span>
                    <span className="text-emerald-400 font-bold text-lg">{visibleCount}</span>
                    <span className="text-slate-600">/ {CV_CARDS.length}</span>
                </div>
            </div>

            {/* Applied CSS display */}
            <div className="mb-4 p-3 bg-slate-900/60 border border-slate-700 rounded-lg text-xs font-mono">
                <div><span className="text-slate-500">.cv-card {"{"} </span></div>
                {cvEnabled ? (
                    <>
                        <div className="pl-4"><span className="text-emerald-300">content-visibility: auto;</span></div>
                        <div className="pl-4"><span className="text-cyan-300">contain-intrinsic-size: 0 160px;</span>
                            <span className="text-slate-500 ml-2">/* placeholder height while skipped */</span>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="pl-4"><span className="text-red-400 line-through opacity-60">content-visibility: auto;</span></div>
                        <div className="pl-4"><span className="text-red-400 line-through opacity-60">contain-intrinsic-size: 0 160px;</span></div>
                    </>
                )}
                <div><span className="text-slate-500">{"}"}</span></div>
            </div>

            {/* Scrollable card list */}
            <div
                ref={containerRef}
                className="h-[480px] overflow-y-auto border border-slate-700 rounded-xl bg-slate-900/40 p-4 space-y-3"
            >
                {CV_CARDS.map((card) => (
                    <div
                        key={card.id}
                        data-card-id={String(card.id)}
                        style={
                            cvEnabled
                                ? { contentVisibility: "auto", containIntrinsicSize: "0 160px" }
                                : {}
                        }
                        className="p-4 border border-slate-700 rounded-xl bg-slate-800/50 hover:border-slate-600 transition-colors"
                    >
                        <div className="flex items-start justify-between gap-4 mb-2">
                            <h4 className="text-slate-200 font-semibold text-sm">{card.title}</h4>
                            <span className="text-slate-500 text-xs shrink-0">{card.readTime} read</span>
                        </div>
                        <p className="text-slate-400 text-xs mb-3 line-clamp-2">{card.excerpt}</p>
                        <div className="flex gap-2">
                            {card.tags.map((tag) => (
                                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/40 text-emerald-400 border border-emerald-700/30">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-400">
                <div className="p-3 bg-slate-800/40 border border-slate-700 rounded-lg">
                    <p className="text-slate-300 font-semibold mb-1">How it works</p>
                    <p>The browser reserves a placeholder area (<code className="bg-slate-900 px-1 rounded">contain-intrinsic-size</code>) for
                        each off-screen card so the scrollbar height stays accurate. Actual layout and paint are deferred
                        until the card is about to enter the viewport.</p>
                </div>
                <div className="p-3 bg-slate-800/40 border border-slate-700 rounded-lg">
                    <p className="text-slate-300 font-semibold mb-1">Best use cases</p>
                    <ul className="list-disc pl-4 space-y-0.5">
                        <li>Long article feeds / blog indexes</li>
                        <li>Product listing pages with many cards</li>
                        <li>Infinite scroll lists (with fixed heights)</li>
                        <li>Dashboard sections below the fold</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

// ─── Section D: The Browser Rendering Pipeline ───────────────────────────────

function RenderingPipelineExplainer() {
    const [activeStep, setActiveStep] = useState<number | null>(null);

    const steps = [
        {
            name: "JavaScript",
            color: "text-yellow-400",
            bg: "bg-yellow-950/30 border-yellow-700/40",
            desc: "JS runs on the main thread. Long tasks (>50ms) block everything downstream — input events queue up, animations stutter.",
            tip: "Use useTransition, useDeferredValue, and web workers to yield the main thread.",
        },
        {
            name: "Style",
            color: "text-purple-400",
            bg: "bg-purple-950/30 border-purple-700/40",
            desc: "Browser matches CSS selectors to DOM nodes and computes final styles. Complex selectors (e.g., .a .b .c:nth-child(3)) are expensive at scale.",
            tip: "Use CSS containment to limit style recalculation scope.",
        },
        {
            name: "Layout",
            color: "text-red-400",
            bg: "bg-red-950/30 border-red-700/40",
            desc: "Browser calculates size and position of every element. Triggered by changing margin, padding, width, height, top, left, etc.",
            tip: "Avoid layout-triggering CSS in animations. Use transform instead.",
        },
        {
            name: "Paint",
            color: "text-orange-400",
            bg: "bg-orange-950/30 border-orange-700/40",
            desc: "Browser draws pixels into layers — fills, borders, shadows, text. Triggered by background-color, color, box-shadow changes.",
            tip: "Use will-change: transform to promote elements to their own layer, skipping paint.",
        },
        {
            name: "Composite",
            color: "text-emerald-400",
            bg: "bg-emerald-950/30 border-emerald-700/40",
            desc: "The compositor thread merges painted layers onto the screen. transform and opacity changes live here — no Layout or Paint needed.",
            tip: "This is where all your transform/opacity animations run. Stay here!",
        },
    ];

    return (
        <div className="glass-panel p-6 mb-6">
            <h2 className="text-2xl font-bold mb-2 text-emerald-400">D. The Browser Rendering Pipeline</h2>
            <p className="text-sm text-slate-300 mb-6">
                Click each stage to understand what triggers it and how to avoid the expensive ones in your animations and React updates.
            </p>

            {/* Pipeline visualization */}
            <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2">
                {steps.map((step, i) => (
                    <div key={step.name} className="flex items-center gap-1 shrink-0">
                        <button
                            onClick={() => setActiveStep(activeStep === i ? null : i)}
                            className={`px-4 py-2.5 rounded-xl border font-semibold text-sm transition-all ${activeStep === i
                                ? `${step.bg} ${step.color} scale-105 shadow-lg`
                                : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                                }`}
                        >
                            {step.name}
                        </button>
                        {i < steps.length - 1 && (
                            <span className="text-slate-600 text-lg">→</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Detail panel */}
            {activeStep !== null && (
                <div className={`p-5 rounded-xl border mb-6 transition-all ${steps[activeStep].bg}`}>
                    <h4 className={`font-bold text-lg mb-2 ${steps[activeStep].color}`}>
                        {steps[activeStep].name}
                    </h4>
                    <p className="text-slate-300 text-sm mb-3">{steps[activeStep].desc}</p>
                    <div className="flex items-start gap-2">
                        <span className="text-emerald-400 shrink-0">💡</span>
                        <p className="text-emerald-300 text-sm">{steps[activeStep].tip}</p>
                    </div>
                </div>
            )}

            {/* Optimization summary table */}
            <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                    <thead>
                        <tr className="border-b border-slate-700">
                            <th className="pb-2 pr-4 text-slate-400">Optimization</th>
                            <th className="pb-2 pr-4 text-slate-400">Render time</th>
                            <th className="pb-2 pr-4 text-slate-400">Paint reduction</th>
                            <th className="pb-2 text-slate-400">FPS gain</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {[
                            ["CSS containment", "30–50% faster", "40–60%", "+10–15 FPS"],
                            ["transform-based animations", "60–80% faster", "70–90%", "+20–30 FPS"],
                            ["content-visibility: auto", "~40% faster", "Significant", "Varies"],
                            ["Reduce selector complexity", "20–30% faster", "15–25%", "+5–10 FPS"],
                            ["will-change: transform", "GPU promotion", "Significant", "Varies"],
                        ].map(([opt, render, paint, fps]) => (
                            <tr key={opt} className="hover:bg-slate-800/40 transition-colors">
                                <td className="py-2 pr-4 text-slate-300 font-mono">{opt}</td>
                                <td className="py-2 pr-4 text-emerald-400">{render}</td>
                                <td className="py-2 pr-4 text-cyan-400">{paint}</td>
                                <td className="py-2 text-teal-400">{fps}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ─── Root export ──────────────────────────────────────────────────────────────

export function CSSAnimationDemo() {
    return (
        <>
            <GPUvsCPUDemo />
            <CSSContainmentDemo />
            <ContentVisibilityDemo />
            <RenderingPipelineExplainer />
        </>
    );
}
