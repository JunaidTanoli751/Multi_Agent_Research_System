import { Search, Github, History, Plus, Circle } from 'lucide-react'

export default function Navbar({ apiOnline, onNewResearch, onToggleHistory, historyOpen }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-soft bg-ink-900/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 md:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brass-soft text-brass-bright">
            <Search size={17} strokeWidth={2.5} />
          </div>
          <span className="font-display text-[17px] font-semibold tracking-tight text-ink2-primary">
            Research<span className="text-brass-bright">AI</span>
          </span>
        </div>

        <nav className="hidden items-center gap-1.5 md:flex">
          <button onClick={onNewResearch} className="btn-secondary !px-3.5 !py-2 text-sm">
            <Plus size={15} />
            New Research
          </button>
          <button
            onClick={onToggleHistory}
            className={`btn-secondary !px-3.5 !py-2 text-sm ${historyOpen ? 'border-brass/40 text-brass-bright' : ''}`}
          >
            <History size={15} />
            History
          </button>

          <div className="mx-1.5 h-5 w-px bg-border-soft" />

          <div className="flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-raised px-3 py-1.5 text-xs text-ink2-secondary">
            <Circle
              size={7}
              fill="currentColor"
              className={apiOnline ? 'text-signal-green' : 'text-signal-red'}
            />
            {apiOnline ? 'API online' : 'API offline'}
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong text-ink2-secondary transition-colors hover:border-brass/40 hover:text-ink2-primary"
            aria-label="View source on GitHub"
          >
            <Github size={16} />
          </a>
        </nav>

        {/* Mobile: compact controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Circle size={7} fill="currentColor" className={apiOnline ? 'text-signal-green' : 'text-signal-red'} />
          <button
            onClick={onToggleHistory}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong text-ink2-secondary"
            aria-label="Toggle research history"
          >
            <History size={16} />
          </button>
          <button
            onClick={onNewResearch}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong text-ink2-secondary"
            aria-label="Start new research"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
