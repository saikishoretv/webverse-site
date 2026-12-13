'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-lg font-bold tracking-tight text-white">
            web<span className="text-indigo-400">verse</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-white transition-colors">
              Products
              <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 rounded-xl border border-zinc-800 bg-zinc-900 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 p-1">
              <Link href="/chatbox" className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors">
                <span className="text-zinc-100 font-medium">Chatbox</span>
                <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded-full">Beta</span>
              </Link>
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg cursor-not-allowed opacity-50">
                <span className="text-zinc-300 font-medium">EdUser</span>
                <span className="text-[10px] font-semibold bg-zinc-700/50 text-zinc-400 border border-zinc-700 px-1.5 py-0.5 rounded-full">Soon</span>
              </div>
            </div>
          </div>
          <a href="mailto:hello@webverse.work" className="hover:text-white transition-colors">Contact</a>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://chatbox.webverse.work"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors"
          >
            Try Chatbox
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-zinc-400 hover:text-white" onClick={() => setOpen(o => !o)}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 py-4 space-y-3 text-sm">
          <Link href="/chatbox" className="flex items-center gap-2 text-zinc-300" onClick={() => setOpen(false)}>
            Chatbox <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded-full">Beta</span>
          </Link>
          <div className="flex items-center gap-2 text-zinc-500 cursor-not-allowed">
            EdUser <span className="text-[10px] font-semibold bg-zinc-700/50 text-zinc-400 border border-zinc-700 px-1.5 py-0.5 rounded-full">Soon</span>
          </div>
          <a href="mailto:hello@webverse.work" className="block text-zinc-300">Contact</a>
          <a href="https://chatbox.webverse.work" target="_blank" rel="noopener noreferrer" className="block mt-2 text-center px-4 py-2 rounded-lg bg-indigo-500 text-white font-medium">
            Try Chatbox
          </a>
        </div>
      )}
    </header>
  )
}
