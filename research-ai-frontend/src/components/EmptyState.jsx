import { Search, Globe, BookOpen, FileText, Gavel } from 'lucide-react'

const STEPS = [
  { icon: Globe, label: 'Search the web' },
  { icon: BookOpen, label: 'Read reliable sources' },
  { icon: FileText, label: 'Generate structured reports' },
  { icon: Gavel, label: 'Critique the result' },
]

export default function EmptyState() {
  return (
    <div className="mt-4 flex flex-col items-center text-center animate-fadeUp">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brass-soft text-brass-bright">
        <Search size={24} strokeWidth={2} />
      </div>
      <h2 className="font-display text-2xl font-medium text-ink2-primary">
        Your AI research team, working together.
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-ink2-secondary">
        Search the web, read reliable sources, generate structured reports, and let an AI
        critic review the final result — end to end, from one topic.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STEPS.map(({ icon: Icon, label }, i) => (
          <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-border-soft bg-surface/40 px-4 py-4">
            <Icon size={16} className="text-brass-bright" />
            <span className="text-xs text-ink2-secondary">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
