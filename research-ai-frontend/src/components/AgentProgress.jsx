import { Search, FileSearch, PenLine, Gavel, Check, AlertTriangle } from 'lucide-react'

const AGENTS = [
  { key: 'search', label: 'Search Agent', desc: 'Finds recent and reliable sources', icon: Search },
  { key: 'read', label: 'Reader Agent', desc: 'Reads and extracts information from sources', icon: FileSearch },
  { key: 'write', label: 'Writer Agent', desc: 'Creates a structured research report', icon: PenLine },
  { key: 'critique', label: 'Critic Agent', desc: 'Reviews the report and gives feedback', icon: Gavel },
]

// NOTE: the backend only reports job-level status (pending / running / completed /
// failed) — it does not tell us which of the four agents is currently active. So
// this rail intentionally never claims a specific agent has finished mid-run; it
// shows an ambient "the pipeline is working" wave while running, and only marks
// every step complete once the backend confirms the whole job is done.
export default function AgentProgress({ status, topic, error }) {
  const isRunning = status === 'pending' || status === 'running'
  const isDone = status === 'completed'
  const isFailed = status === 'failed'

  return (
    <div className="glass-panel w-full animate-fadeUp p-6 md:p-8">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-ink2-tertiary">Researching</p>
          <h3 className="mt-1 font-display text-lg font-medium text-ink2-primary md:text-xl">{topic}</h3>
        </div>
        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium ${
            isFailed
              ? 'border-signal-red/40 bg-signal-red/10 text-signal-red'
              : isDone
              ? 'border-signal-green/40 bg-signal-green/10 text-signal-green'
              : 'border-brass/40 bg-brass-soft text-brass-bright'
          }`}
        >
          {isFailed ? 'Failed' : isDone ? 'Completed' : status === 'pending' ? 'Queued' : 'Running'}
        </span>
      </div>

      {/* Relay rail */}
      <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-4">
        {/* connecting line */}
        <div className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px md:top-5 md:left-5 md:h-px md:w-[calc(100%-2.5rem)] md:block bg-border-strong">
          <div
            className={`h-full transition-all duration-700 ease-out ${isFailed ? 'bg-signal-red/50' : 'bg-brass'}`}
            style={{ width: isDone || isFailed ? '100%' : '0%' }}
          />
        </div>
        {/* mobile vertical line */}
        <div className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-border-strong md:hidden">
          <div
            className={`w-full transition-all duration-700 ease-out ${isFailed ? 'bg-signal-red/50' : 'bg-brass'}`}
            style={{ height: isDone || isFailed ? '100%' : '0%' }}
          />
        </div>

        {AGENTS.map((agent, i) => {
          const Icon = agent.icon
          return (
            <div key={agent.key} className="relative z-10 flex items-start gap-4 md:flex-1 md:flex-col md:items-start md:gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isDone
                    ? 'border-brass bg-brass text-ink-900'
                    : isFailed
                    ? 'border-border-strong bg-surface text-ink2-tertiary'
                    : 'border-brass/50 bg-surface text-brass-bright'
                }`}
                style={
                  isRunning
                    ? { animation: 'pulseRing 2s ease-out infinite', animationDelay: `${i * 0.4}s` }
                    : undefined
                }
              >
                {isDone ? <Check size={18} strokeWidth={3} /> : <Icon size={17} />}
              </div>
              <div className="pt-1 md:pt-0">
                <p className="text-sm font-medium text-ink2-primary">{agent.label}</p>
                <p className="mt-0.5 text-xs text-ink2-secondary">{agent.desc}</p>
              </div>
            </div>
          )
        })}
      </div>

      {isRunning && (
        <p className="mt-8 flex items-center gap-2 text-xs text-ink2-tertiary">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
          </span>
          Agents are working — search, read, write and critique run in sequence, this can take a minute.
        </p>
      )}

      {isFailed && (
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-signal-red/30 bg-signal-red/10 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-signal-red" />
          <div>
            <p className="text-sm font-medium text-ink2-primary">The research job failed</p>
            <p className="mt-1 text-xs text-ink2-secondary">
              {error || 'Something went wrong on the backend while running the pipeline.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
