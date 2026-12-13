import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Chatbox — AI-powered WhatsApp inbox',
  description: 'Handle every customer query and order automatically with Chatbox. AI agents, workflows, canned responses and more — built for small business.',
}

const features = [
  {
    title: 'AI Agent Responses',
    desc: 'Your AI agent handles customer queries 24/7 — answers product questions, checks order status, and resolves common issues without human intervention.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    title: 'Order Management',
    desc: 'Collect orders directly over WhatsApp. Customers browse, confirm, and pay — the agent guides them through every step automatically.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    ),
  },
  {
    title: 'Automated Workflows',
    desc: 'Trigger sequences on new orders, inbound messages, or status changes. Send confirmations, follow-ups, and reminders on autopilot.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    ),
  },
  {
    title: 'Canned Messages',
    desc: 'Save your most-used replies and send them in one click. Keep responses consistent and reduce response time for your team.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    ),
  },
  {
    title: 'Filters & Tags',
    desc: 'Organise every conversation with custom tags. Filter by status, tag, or agent to focus on what matters and nothing else.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    ),
  },
  {
    title: 'Multi-account Inbox',
    desc: 'Manage multiple WhatsApp numbers and team members from a single dashboard. Assign conversations, track activity, and stay in sync.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
  },
]

const steps = [
  { step: '01', title: 'Connect your WhatsApp', desc: 'Link your WhatsApp Business account in under 2 minutes.' },
  { step: '02', title: 'Configure your AI agent', desc: 'Tell it about your products, FAQs, and how to handle orders.' },
  { step: '03', title: 'Set up workflows', desc: 'Automate confirmations, follow-ups, and notifications.' },
  { step: '04', title: 'Go live', desc: 'Your AI agent handles customers while you focus on the business.' },
]

export default function ChatboxPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-24 px-6 overflow-hidden">
          <div className="absolute inset-0 flex items-start justify-center pointer-events-none" aria-hidden>
            <div className="w-[700px] h-[400px] rounded-full bg-indigo-600/8 blur-[140px] mt-10" />
          </div>

          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <Link href="/" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Webverse</Link>
              <span className="text-zinc-700">/</span>
              <span className="text-xs text-zinc-400">Chatbox</span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <span className="text-[11px] font-semibold bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 px-2.5 py-1 rounded-full">Beta</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
              Handle every customer,{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                automatically.
              </span>
            </h1>

            <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
              Chatbox is an AI-powered WhatsApp inbox built for small businesses and e-commerce. Your AI agent answers queries, manages orders, and runs workflows — 24/7, without a team.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://chatbox.webverse.work"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors text-sm"
              >
                Start for free
              </a>
              <a
                href="mailto:hello@webverse.work"
                className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-medium transition-colors text-sm"
              >
                Request a demo
              </a>
            </div>

            <p className="text-xs text-zinc-600 mt-4">No credit card required · Free during beta</p>
          </div>
        </section>

        {/* Placeholder visual */}
        <section className="px-6 pb-24">
          <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-800 bg-zinc-900/50 aspect-[16/7] flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs text-zinc-600">Product screenshot coming soon</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-6 border-t border-zinc-800/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">Features</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Everything your team needs</h2>
              <p className="text-zinc-400 mt-3 max-w-xl mx-auto">From AI automation to manual controls — Chatbox gives you the full toolkit to manage customer conversations at scale.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map(({ title, desc, icon }) => (
                <div key={title} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-zinc-700 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                    <svg className="w-4.5 h-4.5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {icon}
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-6 border-t border-zinc-800/50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">How it works</p>
              <h2 className="text-3xl font-bold text-white">Up and running in minutes</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {steps.map(({ step, title, desc }) => (
                <div key={step} className="relative text-center md:text-left">
                  <span className="text-4xl font-bold text-zinc-800 leading-none">{step}</span>
                  <h3 className="font-semibold text-white mt-2 mb-1">{title}</h3>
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
              <span className="inline-block text-[11px] font-semibold bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 px-2.5 py-1 rounded-full mb-4">Free during Beta</span>
              <h2 className="text-3xl font-bold text-white mb-3">Start automating today</h2>
              <p className="text-zinc-400 mb-8">Join businesses already using Chatbox to handle customers on WhatsApp.</p>
              <a
                href="https://chatbox.webverse.work"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors text-sm"
              >
                Get started free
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
