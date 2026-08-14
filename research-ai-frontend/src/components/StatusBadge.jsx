const CONFIG = {
  completed: { label: 'Completed', dot: 'bg-signal-green', text: 'text-signal-green' },
  running: { label: 'Running', dot: 'bg-signal-blue', text: 'text-signal-blue' },
  pending: { label: 'Pending', dot: 'bg-signal-amber', text: 'text-signal-amber' },
  failed: { label: 'Failed', dot: 'bg-signal-red', text: 'text-signal-red' },
}

export default function StatusBadge({ status, size = 'sm' }) {
  const cfg = CONFIG[status] || CONFIG.pending
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-raised px-2.5 py-1 ${
        size === 'sm' ? 'text-[11px]' : 'text-xs'
      } font-medium ${cfg.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}
