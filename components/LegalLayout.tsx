import Navbar from './Navbar'
import Footer from './Footer'

export default function LegalLayout({ title, updated, children }: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
            <p className="text-sm text-zinc-500">Last updated: {updated}</p>
          </div>
          <div className="prose prose-invert prose-zinc max-w-none
            prose-headings:font-semibold prose-headings:text-white
            prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-3
            prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
            prose-p:text-zinc-400 prose-p:leading-relaxed
            prose-li:text-zinc-400 prose-li:leading-relaxed
            prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-zinc-200
            prose-hr:border-zinc-800">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
