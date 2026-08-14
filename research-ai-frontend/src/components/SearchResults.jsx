import { ExternalLink, Globe2 } from 'lucide-react'

// The search agent's tool returns blocks separated by "----", each with
// Title / URL / Snippet lines (see tools.py). The agent's final message may
// preserve that shape or may summarize it in prose — we handle both.
function parseBlocks(text) {
  if (!text) return []
  const blocks = text.split(/\n?-{3,}\n?/).map((b) => b.trim()).filter(Boolean)

  const parsed = blocks
    .map((block) => {
      const title = block.match(/title:\s*(.+)/i)?.[1]?.trim()
      const url = block.match(/url:\s*(\S+)/i)?.[1]?.trim()
      const snippet = block.match(/snippet:\s*([\s\S]*)/i)?.[1]?.trim()
      if (!title && !url) return null
      return { title: title || url, url, snippet }
    })
    .filter(Boolean)

  return parsed
}

function linkify(text) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g)
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noreferrer"
        className="text-signal-blue hover:underline break-all"
      >
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

export default function SearchResults({ content }) {
  const cards = parseBlocks(content)

  if (!content) {
    return <p className="text-sm text-ink2-tertiary">No search results were recorded for this job.</p>
  }

  if (cards.length === 0) {
    return (
      <div className="glass-panel p-6">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink2-secondary">{linkify(content)}</p>
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 animate-fadeUp">
      {cards.map((card, i) => (
        <div key={i} className="glass-panel flex flex-col gap-2 p-4">
          <div className="flex items-start gap-2">
            <Globe2 size={15} className="mt-0.5 shrink-0 text-brass-bright" />
            <p className="text-sm font-medium leading-snug text-ink2-primary">{card.title}</p>
          </div>
          {card.snippet && <p className="text-xs leading-relaxed text-ink2-secondary">{card.snippet}</p>}
          {card.url && (
            <a
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className="mt-auto flex items-center gap-1 pt-1 text-xs text-signal-blue hover:underline"
            >
              <span className="truncate">{card.url}</span>
              <ExternalLink size={12} className="shrink-0" />
            </a>
          )}
        </div>
      ))}
    </div>
  )
}
