import { useCallback, useEffect, useRef, useState } from 'react'
import { Copy, Download, RotateCcw, Check, XCircle } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import ResearchInput from '../components/ResearchInput.jsx'
import AgentProgress from '../components/AgentProgress.jsx'
import ResearchHistory from '../components/ResearchHistory.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ReportViewer from '../components/ReportViewer.jsx'
import CriticCard from '../components/CriticCard.jsx'
import SearchResults from '../components/SearchResults.jsx'
import ScrapedContent from '../components/ScrapedContent.jsx'
import { startResearch, getResearchJob, getResearchHistory, checkHealth, ApiError } from '../services/api.js'

const TABS = [
  { key: 'report', label: '📄 Report' },
  { key: 'search', label: '🔍 Sources / Search' },
  { key: 'scraped', label: '📖 Research Content' },
  { key: 'critic', label: '🧐 Critic' },
]

const POLL_INTERVAL_MS = 2500

export default function Dashboard() {
  const [apiOnline, setApiOnline] = useState(true)
  const [job, setJob] = useState(null) // currently displayed job (may be in progress or completed)
  const [errorMsg, setErrorMsg] = useState(null)
  const [starting, setStarting] = useState(false)
  const [activeTab, setActiveTab] = useState('report')
  const [copied, setCopied] = useState(false)

  const [historyOpen, setHistoryOpen] = useState(false)
  const [history, setHistory] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)

  const pollRef = useRef(null)

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
  }, [])

  const refreshHistory = useCallback(async () => {
    setHistoryLoading(true)
    try {
      const data = await getResearchHistory()
      setHistory(Array.isArray(data) ? data : [])
    } catch {
      // history is a convenience panel — fail quietly, don't block the main flow
    } finally {
      setHistoryLoading(false)
    }
  }, [])

  useEffect(() => {
    checkHealth()
      .then(() => setApiOnline(true))
      .catch(() => setApiOnline(false))
    refreshHistory()
    return stopPolling
  }, [refreshHistory, stopPolling])

  const pollJob = useCallback(
    (jobId) => {
      stopPolling()
      pollRef.current = setInterval(async () => {
        try {
          const data = await getResearchJob(jobId)
          setJob(data)
          setApiOnline(true)
          if (data.status === 'completed' || data.status === 'failed') {
            stopPolling()
            refreshHistory()
          }
        } catch (err) {
          if (err instanceof ApiError && err.status === 0) setApiOnline(false)
          stopPolling()
        }
      }, POLL_INTERVAL_MS)
    },
    [stopPolling, refreshHistory]
  )

  async function handleStart(topic) {
    setErrorMsg(null)
    setStarting(true)
    setActiveTab('report')
    try {
      const { job_id } = await startResearch(topic)
      const initial = {
        job_id,
        topic,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        result: null,
        error: null,
      }
      setJob(initial)
      setApiOnline(true)
      pollJob(job_id)
    } catch (err) {
      setApiOnline(!(err instanceof ApiError && err.status === 0))
      setErrorMsg(err.message || 'Could not start research. Please try again.')
    } finally {
      setStarting(false)
    }
  }

  async function handleSelectHistory(jobId) {
    setHistoryOpen(false)
    setErrorMsg(null)
    stopPolling()
    try {
      const data = await getResearchJob(jobId)
      setJob(data)
      setApiOnline(true)
      setActiveTab('report')
      if (data.status === 'pending' || data.status === 'running') pollJob(jobId)
    } catch (err) {
      setErrorMsg(err.message || 'Could not load that research job.')
    }
  }

  function handleNewResearch() {
    stopPolling()
    setJob(null)
    setErrorMsg(null)
    setHistoryOpen(false)
  }

  function handleCopy() {
    if (!job?.result?.report) return
    navigator.clipboard.writeText(job.result.report).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  function handleDownload() {
    if (!job?.result?.report) return
    const blob = new Blob([job.result.report], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(job.topic || 'research-report').slice(0, 60).replace(/[^\w-]+/g, '-')}.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const isRunning = job && (job.status === 'pending' || job.status === 'running')
  const isDone = job && job.status === 'completed'
  const isFailed = job && job.status === 'failed'

  return (
    <div className="min-h-screen">
      <Navbar
        apiOnline={apiOnline}
        onNewResearch={handleNewResearch}
        onToggleHistory={() => setHistoryOpen((v) => !v)}
        historyOpen={historyOpen}
      />

      <ResearchHistory
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        jobs={history}
        loading={historyLoading}
        onSelect={handleSelectHistory}
        onRefresh={refreshHistory}
        activeJobId={job?.job_id}
      />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 md:px-8 md:pt-16">
        {!apiOnline && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-signal-red/30 bg-signal-red/10 px-4 py-3 text-sm text-signal-red animate-fadeUp">
            <XCircle size={16} className="shrink-0" />
            Can’t reach the backend. Make sure your FastAPI server is running at the configured API URL.
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-signal-red/30 bg-signal-red/10 px-4 py-3 text-sm text-signal-red animate-fadeUp">
            <XCircle size={16} className="shrink-0" />
            {errorMsg}
          </div>
        )}

        {!job && (
          <>
            <div className="text-center">
              <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink2-primary md:text-6xl">
                Research anything.
                <br />
                <span className="bg-gradient-to-r from-brass-bright to-brass bg-clip-text text-transparent">
                  Understand everything.
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink2-secondary md:text-base">
                An AI-powered multi-agent research system that searches the web, reads sources,
                generates structured reports, and critiques its own work.
              </p>
            </div>

            <div className="mx-auto mt-9 max-w-2xl">
              <ResearchInput onSubmit={handleStart} disabled={starting} />
            </div>

            <div className="mt-20">
              <EmptyState />
            </div>
          </>
        )}

        {isRunning && (
          <div className="mt-2">
            <AgentProgress status={job.status} topic={job.topic} />
          </div>
        )}

        {isFailed && (
          <div className="mt-2 space-y-6">
            <AgentProgress status={job.status} topic={job.topic} error={job.error} />
            <button onClick={handleNewResearch} className="btn-secondary mx-auto flex">
              <RotateCcw size={15} />
              Try a new research
            </button>
          </div>
        )}

        {isDone && (
          <div className="space-y-6 animate-fadeUp">
            <div className="flex flex-col gap-4 border-b border-border-soft pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-ink2-tertiary">Research Report</p>
                <h2 className="mt-1 font-display text-2xl font-medium text-ink2-primary">{job.topic}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={handleCopy} className="btn-secondary text-sm">
                  {copied ? <Check size={14} className="text-signal-green" /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button onClick={handleDownload} className="btn-secondary text-sm">
                  <Download size={14} />
                  Download
                </button>
                <button onClick={handleNewResearch} className="btn-primary text-sm">
                  <RotateCcw size={14} />
                  New Research
                </button>
              </div>
            </div>

            <div className="flex gap-1 overflow-x-auto border-b border-border-soft">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.key ? 'text-brass-bright' : 'text-ink2-secondary hover:text-ink2-primary'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brass" />
                  )}
                </button>
              ))}
            </div>

            <div>
              {activeTab === 'report' && <ReportViewer report={job.result?.report} />}
              {activeTab === 'search' && <SearchResults content={job.result?.search_result} />}
              {activeTab === 'scraped' && <ScrapedContent content={job.result?.scraped_content} />}
              {activeTab === 'critic' && <CriticCard feedback={job.result?.feedback} />}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
