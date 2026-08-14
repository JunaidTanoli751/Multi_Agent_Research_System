import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'

const EXAMPLES = [
  'Impact of AI on cybersecurity',
  'Future of autonomous vehicles',
  'AI in healthcare',
  'Quantum computing and cryptography',
]

export default function ResearchInput({ onSubmit, disabled }) {
  const [value, setValue] = useState('')

  function submit(topic) {
    const trimmed = topic.trim()
    if (!trimmed || disabled) return
    onSubmit(trimmed)
  }

  return (
    <div className="w-full animate-fadeUp">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit(value)
        }}
        className="glass-panel flex flex-col gap-3 p-2.5 sm:flex-row sm:items-center sm:p-2.5"
      >
        <div className="flex flex-1 items-center gap-3 rounded-xl px-3.5 py-3">
          <Sparkles size={18} className="shrink-0 text-brass-bright" />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter a research topic… e.g. Impact of artificial intelligence on cybersecurity"
            className="w-full bg-transparent text-[15px] text-ink2-primary placeholder:text-ink2-tertiary focus:outline-none"
            aria-label="Research topic"
          />
        </div>
        <button type="submit" disabled={disabled || !value.trim()} className="btn-primary w-full sm:w-auto">
          Start Research
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-ink2-tertiary">Try:</span>
        {EXAMPLES.map((ex) => (
          <button key={ex} type="button" onClick={() => setValue(ex)} className="chip">
            {ex}
          </button>
        ))}
      </div>
    </div>
  )
}
