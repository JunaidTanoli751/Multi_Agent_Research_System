export default function ScrapedContent({ content }) {
  if (!content) {
    return <p className="text-sm text-ink2-tertiary">No scraped content was recorded for this job.</p>
  }

  const paragraphs = content
    .split(/\n{1,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="glass-panel animate-fadeUp p-6 md:p-8">
      <article className="font-serif text-[1.05rem] leading-[1.8] text-ink2-secondary">
        {paragraphs.map((p, i) => (
          <p key={i} className={i > 0 ? 'mt-4' : ''}>
            {p}
          </p>
        ))}
      </article>
    </div>
  )
}
