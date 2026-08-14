import { X, Inbox, RefreshCcw } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'

// A right-side drawer used consistently across breakpoints (toggled from the
// navbar's History button). Keeping one behavior for mobile and desktop avoids
// the panel silently disappearing on some viewport widths.
export default function ResearchHistory({ open, onClose, jobs, loading, onSelect, onRefresh, activeJobId }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm transform flex-col border-l border-border-soft bg-surface/95 backdrop-blur-xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-display text-sm font-semibold text-ink2-primary">Research History</h4>
            <div className="flex items-center gap-1">
              <button
                onClick={onRefresh}
                className="flex h-7 w-7 items-center justify-center rounded-md text-ink2-tertiary transition-colors hover:text-brass-bright"
                aria-label="Refresh history"
              >
                <RefreshCcw size={14} />
              </button>
              <button
                onClick={onClose}
                className="flex h-7 w-7 items-center justify-center rounded-md text-ink2-tertiary transition-colors hover:text-ink2-primary"
                aria-label="Close history"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto pr-1">
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl border border-border-soft bg-surface-raised/60" />
              ))}

            {!loading && jobs.length === 0 && (
              <div className="mt-10 flex flex-col items-center gap-2 text-center text-ink2-tertiary">
                <Inbox size={22} />
                <p className="text-xs">No research yet. Your past jobs will show up here.</p>
              </div>
            )}

            {!loading &&
              jobs.map((job) => (
                <button
                  key={job.job_id}
                  onClick={() => onSelect(job.job_id)}
                  className={`block w-full rounded-xl border p-3 text-left transition-colors ${
                    job.job_id === activeJobId
                      ? 'border-brass/50 bg-brass-soft'
                      : 'border-border-soft bg-surface-raised/50 hover:border-border-strong hover:bg-surface-raised'
                  }`}
                >
                  <p className="line-clamp-2 text-[13px] font-medium leading-snug text-ink2-primary">{job.topic}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <StatusBadge status={job.status} />
                  </div>
                </button>
              ))}
          </div>
        </div>
      </aside>
    </>
  )
}
