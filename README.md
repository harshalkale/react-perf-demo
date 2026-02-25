# React Performance Masterclass

An interactive demonstration of advanced React performance optimization techniques built with [Next.js](https://nextjs.org) (App Router), React 19, and the experimental React Compiler.

This project serves as a live companion to performance masterclass principles. It allows you to explore, verify, and measure performance techniques using React DevTools.

## 🚀 Interactive Demos

The repository is structured into 6 core performance themes:

1. **Built-in Primitives** (`/primitives`)
   Explore memoization strategies (`useMemo`, `useCallback`, `React.memo`) and concurrent React hooks (`useTransition`, `useDeferredValue`).
2. **React Compiler** (`/compiler`)
   See the power of automatic memoization out-of-the-box using the experimental React Compiler, showcasing how pure components are optimized automatically while impure components are not.
3. **Profiling & Measuring** (`/profiling`)
   Learn how to identify UI bottlenecks using React Scan and React DevTools Profiler.
4. **Server Components (RSC)** (`/rsc`)
   Understand the zero-bundle impact of React Server Components and Streaming SSR using React Suspense.
5. **Virtualization** (`/virtualization`)
   Render thousands of list items efficiently without dropping frames using [TanStack Virtual](https://tanstack.com/virtual/latest).
6. **CSS & Animation** (`/css-animation`)
   Leverage modern CSS properties like `content-visibility` and GPU-accelerated CSS transforms for silky-smooth animations instead of JavaScript.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Library:** React 19 (release candidate)
- **Styling:** Tailwind CSS 4
- **Optimizations:** React Compiler (`babel-plugin-react-compiler`), `@eslint-plugin-react-compiler`

## 🏃‍♂️ Getting Started

1. Install dependencies:

```bash
npm install
# or yarn, pnpm, bun
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤝 Verification & Debugging

You are highly encouraged to use [React DevTools](https://react.dev/learn/react-developer-tools) while playing with these demos. Remember to turn on "**Highlight updates when components render**" in the React Profiler settings to see exactly when and where components re-render based on different optimization patterns!
