import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Webverse — Software that moves with your business',
  description: 'Webverse builds AI-powered tools for small businesses and e-commerce. Automate customer conversations, orders, and more.',
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-24 px-6 overflow-hidden">
          {/* Glow */}
          <div className="absolute inset-0 flex items-start justify-center pointer-events-none" aria-hidden>
            <div className="w-[600px] h-[400px] rounded-full bg-indigo-600/10 blur-[120px] mt-16" />
          </div>

          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-400 border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Products in active development
            </div>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
              Software that{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                moves with
              </span>{' '}
              your business.
            </h1>

            <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
              Webverse builds focused tools that help small businesses and e-commerce teams automate the work that shouldn&apos;t need humans.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/chatbox"
                className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors text-sm"
              >
                Explore Chatbox
              </Link>
              <a
                href="mailto:hello@webverse.work"
                className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-medium transition-colors text-sm"
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 text-center mb-12">Our Products</p>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Chatbox */}
              <Link
                href="/chatbox"
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 hover:border-indigo-500/40 hover:bg-zinc-900 transition-all duration-200"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-600/5 to-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                    </div>
                    <span className="text-[11px] font-semibold bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded-full">Beta</span>
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-2">Chatbox</h2>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    AI-powered WhatsApp inbox for small businesses. Auto-handle customer queries, manage orders, and automate follow-ups — all from one place.
                  </p>
                  <span className="text-sm font-medium text-indigo-400 group-hover:text-indigo-300 flex items-center gap-1 transition-colors">
                    Learn more
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* EdUser — coming soon */}
              <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 opacity-60 cursor-not-allowed select-none">
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-700/30 border border-zinc-700/40 flex items-center justify-center">
                      <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <span className="text-[11px] font-semibold bg-zinc-700/40 text-zinc-400 border border-zinc-700 px-2 py-0.5 rounded-full">Coming Soon</span>
                  </div>
                  <h2 className="text-xl font-semibold text-zinc-300 mb-2">EdUser</h2>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-5">
                    Interactive product walkthroughs and onboarding flows. Help your users learn your product faster with guided, in-app experiences.
                  </p>
                  <span className="text-sm font-medium text-zinc-600 flex items-center gap-1">
                    Coming soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-6 border-t border-zinc-800/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Built with a simple belief</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Small businesses deserve the same powerful automation that enterprises use — without the complexity or the price tag.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-16 text-left">
              {[
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  ),
                  title: 'Fast to set up',
                  desc: 'No engineers needed. Connect your tools and go live in minutes.',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  ),
                  title: 'AI-first',
                  desc: 'Every product is built around AI so you spend less time on repetitive tasks.',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  ),
                  title: 'Private by default',
                  desc: 'Your data stays yours. No third-party selling, no surprises.',
                },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                    <svg className="w-4.5 h-4.5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {icon}
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white mb-1">{title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-12">
              <h2 className="text-3xl font-bold text-white mb-3">Ready to get started?</h2>
              <p className="text-zinc-400 mb-8">Try Chatbox free — no credit card required during beta.</p>
              <a
                href="https://chatbox.webverse.work"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors text-sm"
              >
                Start with Chatbox
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
