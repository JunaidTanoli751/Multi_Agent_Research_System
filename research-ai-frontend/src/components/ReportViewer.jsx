import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function ReportViewer({ report }) {
  if (!report) {
    return <p className="text-sm text-ink2-tertiary">No report was generated for this job.</p>
  }

  return (
    <div className="glass-panel animate-fadeUp p-6 md:p-10">
      <div className="report-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{report}</ReactMarkdown>
      </div>
    </div>
  )
}
