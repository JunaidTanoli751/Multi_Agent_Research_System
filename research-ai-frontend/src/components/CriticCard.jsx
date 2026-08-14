import { ThumbsUp, AlertCircle, Quote } from 'lucide-react'

// The critic chain returns free-form text in a fixed-ish shape:
//   Score: X/10
//   Strengths: - ... - ...
//   Areas to Improve: - ... - ...
//   One line verdict: ...
// We parse defensively — any section that doesn't match is simply skipped,
// and if nothing parses we fall back to showing the raw text.
function parseCritic(text) {
  if (!text) return null

  const scoreMatch = text.match(/score:\s*([\d.]+)\s*\/\s*10/i)
  const score = scoreMatch ? parseFloat(scoreMatch[1]) : null

  const section = (label, stopLabels) => {
    const stopPattern = stopLabels.join('|')
    const re = new RegExp(`${label}:?\\s*([\\s\\S]*?)(?=\\n\\s*(?:${stopPattern})\\s*:|$)`, 'i')
    const m = text.match(re)
    if (!m) return []
    return m[1]
      .split('\n')
      .map((l) => l.replace(/^[-•\s]+/, '').trim())
      .filter(Boolean)
  }

  const strengths = section('strengths', ['areas to improve', 'one line verdict', 'one-line verdict'])
  const improvements = section('areas to improve', ['one line verdict', 'one-line verdict'])
  const verdictMatch = text.match(/one[-\s]?line verdict:?\s*([\s\S]*)/i)
  const verdict = verdictMatch ? verdictMatch[1].trim().split('\n')[0] : null

  const hasStructure = score !== null || strengths.length || improvements.length || verdict
  if (!hasStructure) return null

  return { score, strengths, improvements, verdict }
}

function ScoreGauge({ score }) {
  const pct = Math.max(0, Math.min(1, score / 10))
  const circumference = 2 * Math.PI * 42
  const offset = circumference * (1 - pct)
  const color = score >= 7.5 ? '#34D399' : score >= 5 ? '#C9A227' : '#F2685C'

  return (
    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#22273353" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-2xl font-semibold text-ink2-primary">{score}</span>
        <span className="text-[11px] text-ink2-tertiary">out of 10</span>
      </div>
    </div>
  )
}

export default function CriticCard({ feedback }) {
  const parsed = parseCritic(feedback)

  if (!parsed) {
    return (
      <div className="glass-panel p-6">
        <p className="mb-3 text-sm font-medium text-ink2-primary">Critic feedback</p>
        <p className="whitespace-pre-wrap font-serif text-[15px] leading-relaxed text-ink2-secondary">
          {feedback || 'No critic feedback available yet.'}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5 animate-fadeUp">
      <div className="glass-panel flex flex-col items-center gap-5 p-6 sm:flex-row sm:items-center">
        {parsed.score !== null && <ScoreGauge score={parsed.score} />}
        <div className="text-center sm:text-left">
          <p className="text-xs uppercase tracking-wider text-ink2-tertiary">Research Quality</p>
          <p className="mt-1 font-display text-lg font-medium text-ink2-primary">Critic Review</p>
          {parsed.verdict && (
            <div className="mt-3 flex items-start gap-2 text-sm italic text-ink2-secondary">
              <Quote size={14} className="mt-0.5 shrink-0 text-brass-bright" />
              <span>{parsed.verdict}</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {parsed.strengths.length > 0 && (
          <div className="glass-panel p-5">
            <div className="mb-3 flex items-center gap-2 text-signal-green">
              <ThumbsUp size={15} />
              <p className="text-sm font-medium text-ink2-primary">Strengths</p>
            </div>
            <ul className="space-y-2">
              {parsed.strengths.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink2-secondary">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal-green" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {parsed.improvements.length > 0 && (
          <div className="glass-panel p-5">
            <div className="mb-3 flex items-center gap-2 text-signal-amber">
              <AlertCircle size={15} />
              <p className="text-sm font-medium text-ink2-primary">Areas to Improve</p>
            </div>
            <ul className="space-y-2">
              {parsed.improvements.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink2-secondary">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal-amber" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
