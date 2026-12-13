import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-base font-bold tracking-tight text-white">
            web<span className="text-indigo-400">verse</span>
          </span>
          <p className="text-xs text-zinc-500 mt-1">Software that moves with your business.</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
          <Link href="/chatbox" className="hover:text-zinc-300 transition-colors">Chatbox</Link>
          <span className="cursor-not-allowed opacity-50">EdUser</span>
          <a href="mailto:hello@webverse.work" className="hover:text-zinc-300 transition-colors">Contact</a>
          <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-zinc-300 transition-colors">Terms</Link>
        </nav>

        <div className="text-right">
          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Webverse. All rights reserved.</p>
          <p className="text-xs text-zinc-700 mt-1">
            Part of{' '}
            <a href="https://shanrams.in" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-500 transition-colors">
              Shanrams Group
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
