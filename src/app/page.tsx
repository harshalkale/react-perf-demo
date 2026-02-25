import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />

      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 z-10">
        React Performance<br />
        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Masterclass
        </span>
      </h1>
      <p className="max-w-2xl text-lg md:text-xl text-slate-300 mb-12 z-10">
        Interactive demonstrations of React performance optimization techniques based on the comprehensive guide. Verify techniques live with React DevTools.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full z-10">
        {SECTIONS.map((section) => (
          <Link key={section.href} href={section.href} className="group glass-panel p-6 flex flex-col items-start text-left hover:scale-[1.02] hover:bg-slate-800/50 transition-all duration-300">
            <span className="text-3xl mb-4">{section.icon}</span>
            <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{section.title}</h3>
            <p className="text-slate-400 text-sm mb-4">{section.description}</p>
            <div className="mt-auto flex items-center text-emerald-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
              Explore Demo →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const SECTIONS = [
  {
    title: '1. Built-in Primitives',
    description: 'Explore memoization (useMemo, useCallback, React.memo) and concurrent hooks like useTransition and useDeferredValue.',
    href: '/primitives',
    icon: '⚡',
  },
  {
    title: '2. React Compiler',
    description: 'See the power of automatic memoization out-of-the-box (experimental).',
    href: '/compiler',
    icon: '⚙️',
  },
  {
    title: '3. Profiling & Measuring',
    description: 'Learn to use React Scan and DevTools for finding bottlenecks.',
    href: '/profiling',
    icon: '📊',
  },
  {
    title: '4. Server Components (RSC)',
    description: 'Understand zero-bundle impact components and Streaming SSR with React Suspense.',
    href: '/rsc',
    icon: '☁️',
  },
  {
    title: '5. Virtualization',
    description: 'Render thousands of list items effortlessly using TanStack Virtual.',
    href: '/virtualization',
    icon: '📜',
  },
  {
    title: '6. CSS & Animation',
    description: 'Leverage content-visibility and GPU-accelerated CSS transforms.',
    href: '/css-animation',
    icon: '🎨',
  }
];
