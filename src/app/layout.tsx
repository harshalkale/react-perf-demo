import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'React Performance Guide & Demos',
  description: 'A comprehensive guide showcasing React performance optimization techniques.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen flex flex-col`}>
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              React Perf Demo
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/primitives" className="text-slate-300 hover:text-white transition-colors">Primitives</Link>
              <Link href="/compiler" className="text-slate-300 hover:text-white transition-colors">Compiler</Link>
              <Link href="/profiling" className="text-slate-300 hover:text-white transition-colors">Profiling</Link>
              <Link href="/rsc" className="text-slate-300 hover:text-white transition-colors">RSC</Link>
              <Link href="/virtualization" className="text-slate-300 hover:text-white transition-colors">Virtualization</Link>
              <Link href="/css-animation" className="text-slate-300 hover:text-white transition-colors">CSS & Animation</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  )
}
