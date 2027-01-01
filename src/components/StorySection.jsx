// Case study text shown between slides. Each block is { title, text, steps?, after? }.
export default function StorySection({ blocks }) {
  return (
    <section className="bg-[#050505] text-white px-2 sm:px-10 xl:px-14 py-14 lg:py-20 space-y-14 lg:space-y-20">
      {blocks.map(({ title, text, steps, after }) => (
        <div key={title} className="grid gap-5 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-12">
          <h2 className="font-clash font-medium text-3xl sm:text-4xl leading-[1.1] tracking-tight text-balance">{title}</h2>
          <div className="max-w-2xl space-y-5 font-sans text-base sm:text-lg text-neutral-300 leading-relaxed">
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {steps && (
              <ol className="list-decimal pl-6 space-y-2 marker:text-neutral-400">
                {steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
              </ol>
            )}
            {after && <p>{after}</p>}
          </div>
        </div>
      ))}
    </section>
  )
}
