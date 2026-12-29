import { useEffect, useRef, useState } from 'react'

const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, '0')}`

// A live screen recording of the built app, set inside the case study between slides.
// Chapters jump the video to each interaction; the active one follows playback.
export default function MotionSection({ motion }) {
  const { video, poster, accent = '#E7FF2A', eyebrow, title, intro, details = [], chapters = [] } = motion
  const videoRef = useRef(null)
  const [time, setTime] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Play only while the section is on screen, so the page stays light.
  useEffect(() => {
    const el = videoRef.current
    if (!el || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  const active = chapters.reduce((acc, c, i) => (time >= c.at ? i : acc), 0)

  const jump = (at) => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = at
    el.play().catch(() => {})
  }

  return (
    <section className="relative overflow-hidden bg-[#050505] text-white px-6 sm:px-10 xl:px-14 py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[720px] w-[720px] rounded-full blur-[140px] opacity-25"
        style={{ background: accent }}
      />

      <div className="relative grid gap-12 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-12 items-center">
        <div className="max-w-2xl">
          <p className="font-clash font-semibold text-xs uppercase tracking-[0.2em]" style={{ color: accent }}>
            {eyebrow}
          </p>
          <h2 className="mt-4 font-clash font-medium text-4xl sm:text-5xl leading-[1.05]">{title}</h2>
          <p className="mt-6 font-sans text-neutral-300 text-base sm:text-lg leading-relaxed">{intro}</p>

          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {details.map((d) => (
              <li key={d.title} className="border-t border-white/10 pt-4">
                <p className="font-clash font-semibold text-sm">{d.title}</p>
                <p className="mt-1 font-sans text-sm text-neutral-400 leading-relaxed">{d.text}</p>
              </li>
            ))}
          </ul>

          {chapters.length > 0 && (
            <div className="mt-12">
              <p className="font-clash font-semibold text-xs uppercase tracking-[0.2em] text-neutral-500">
                Jump to
              </p>
              <ol className="mt-4 flex flex-wrap gap-2">
                {chapters.map((c, i) => (
                  <li key={c.label}>
                    <button
                      type="button"
                      onClick={() => jump(c.at)}
                      className="rounded-full border px-4 py-2 font-sans text-sm transition-colors"
                      style={
                        i === active
                          ? { background: accent, borderColor: accent, color: '#0A0A0A' }
                          : { borderColor: 'rgba(255,255,255,0.15)', color: '#d4d4d4' }
                      }
                      aria-current={i === active ? 'true' : undefined}
                    >
                      <span className="tabular-nums opacity-60 mr-2">{fmt(c.at)}</span>
                      {c.label}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="justify-self-center order-first xl:order-none">
          <div className="relative w-[260px] sm:w-[290px] rounded-[3rem] bg-[#1a1a1a] p-3 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
            <video
              ref={videoRef}
              src={video}
              poster={poster}
              muted
              loop
              playsInline
              preload="metadata"
              controls={reduced}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              aria-label={`${title}: screen recording of the working app`}
              className="block w-full rounded-[2.4rem] bg-black aspect-[1180/2556] object-cover"
            />
          </div>
          <p className="mt-5 text-center font-sans text-xs text-neutral-500">
            Recorded on device from the working build
          </p>
        </div>
      </div>
    </section>
  )
}
