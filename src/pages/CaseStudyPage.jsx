import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { TransitionLink, usePageTransition } from '../components/PageTransitionContext'
import { getSlides, projects } from '../data/projects'
import MotionSection from '../components/MotionSection'
import { clubhouseStory } from '../components/ClubhouseStory'
import { mworldStory } from '../components/MworldStory'
import { pawffyStory } from '../components/PawffyStory'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug && p.caseStudy)
  if (!project) return <Navigate to="/projects" replace />
  return <CaseStudy key={project.slug} project={project} />
}

const pad2 = (n) => String(n).padStart(2, '0')
const clamp = (val, min, max) => Math.min(max, Math.max(min, val))
const lerp = (a, b, t) => a + (b - a) * t

// Editorial 3-column layout: sticky project info on the left, scrollable slides
// in the center, and a smoothly gliding thumbnail minimap on the right.
// Written sections per case study, keyed by the slide number they follow.
const stories = { clubhouse: clubhouseStory, mworld: mworldStory, pawffy: pawffyStory }

function CaseStudy({ project }) {
  const story = stories[project.slug]
  const slides = getSlides(project.slug)
  const studies = projects.filter((p) => p.caseStudy)
  const next = studies[(studies.findIndex((p) => p.slug === project.slug) + 1) % studies.length]
  const { navigateWithTransition } = usePageTransition()

  const [activeIndex, setActiveIndex] = useState(0)
  const slidesContainerRef = useRef(null)
  const slideRefs = useRef([])
  const railRef = useRef(null)
  const thumbRefs = useRef([])
  const indicatorRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') navigateWithTransition('/projects')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigateWithTransition])

  // Compute each slide's scrollY anchor so scroll progress and thumbnail jumps stay 1:1.
  const getSlideAnchors = useCallback(() => {
    const topOffset = window.innerWidth >= 1024 ? 28 : 72
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    const anchors = slides.map((_, i) => {
      if (i === 0) return 0
      const el = slideRefs.current[i]
      if (!el) return maxScroll
      const docTop = el.getBoundingClientRect().top + window.scrollY
      return clamp(docTop - topOffset, 0, maxScroll)
    })
    return { anchors, maxScroll }
  }, [slides])

  // Continuously track fractional slide progress and smoothly glide the preview frame & rail.
  useEffect(() => {
    if (slides.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let currentY = 0
    let targetY = 0
    let currentRailScroll = 0
    let targetRailScroll = 0
    let initialized = false
    let rafId = 0
    let lastTime = 0

    const computeTargets = () => {
      const { anchors, maxScroll } = getSlideAnchors()
      const y = clamp(window.scrollY, 0, maxScroll)

      let progress = 0
      if (slides.length > 1) {
        if (y >= maxScroll - 1 && maxScroll > 0) {
          progress = slides.length - 1
        } else {
          let i = 0
          while (i < anchors.length - 1 && y >= anchors[i + 1]) {
            i += 1
          }
          if (i >= anchors.length - 1) {
            progress = anchors.length - 1
          } else {
            const start = anchors[i]
            const end = anchors[i + 1]
            const frac = end > start ? clamp((y - start) / (end - start), 0, 1) : 0
            progress = i + frac
          }
        }
      }

      const rounded = clamp(Math.round(progress), 0, slides.length - 1)
      setActiveIndex((prev) => (prev === rounded ? prev : rounded))

      const i0 = Math.floor(progress)
      const i1 = Math.min(slides.length - 1, i0 + 1)
      const frac = progress - i0
      const t0 = thumbRefs.current[i0]
      const t1 = thumbRefs.current[i1]
      const rail = railRef.current

      if (t0 && t1 && rail) {
        targetY = lerp(t0.offsetTop, t1.offsetTop, frac)
        const thumbH = lerp(t0.offsetHeight, t1.offsetHeight, frac)
        const maxRailScroll = Math.max(0, rail.scrollHeight - rail.clientHeight)
        targetRailScroll = clamp(targetY - rail.clientHeight / 2 + thumbH / 2, 0, maxRailScroll)
      }
    }

    const applyVisuals = (yPos, railPos) => {
      if (indicatorRef.current) {
        indicatorRef.current.style.transform = `translate3d(0, ${yPos}px, 0)`
      }
      if (railRef.current) {
        railRef.current.scrollTop = railPos
      }
    }

    const tick = (now) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60
      lastTime = now

      if (!initialized || reducedMotion) {
        currentY = targetY
        currentRailScroll = targetRailScroll
        initialized = true
        applyVisuals(currentY, currentRailScroll)
        rafId = 0
        return
      }

      const alpha = 1 - Math.exp(-14 * dt)
      currentY = lerp(currentY, targetY, alpha)
      currentRailScroll = lerp(currentRailScroll, targetRailScroll, alpha)

      const settled =
        Math.abs(targetY - currentY) < 0.15 &&
        Math.abs(targetRailScroll - currentRailScroll) < 0.25

      if (settled) {
        currentY = targetY
        currentRailScroll = targetRailScroll
        applyVisuals(currentY, currentRailScroll)
        rafId = 0
        return
      }

      applyVisuals(currentY, currentRailScroll)
      rafId = window.requestAnimationFrame(tick)
    }

    const scheduleUpdate = () => {
      computeTargets()
      if (!rafId) {
        lastTime = 0
        rafId = window.requestAnimationFrame(tick)
      }
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    const ro =
      typeof ResizeObserver !== 'undefined' && slidesContainerRef.current
        ? new ResizeObserver(scheduleUpdate)
        : null
    if (ro && slidesContainerRef.current) {
      ro.observe(slidesContainerRef.current)
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (ro) ro.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [getSlideAnchors, slides.length])

  const jumpToSlide = (index) => {
    const { anchors } = getSlideAnchors()
    const target = anchors[index]
    if (target === undefined) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
  }

  const linkClass = 'font-clash font-semibold text-xs uppercase tracking-[0.16em] text-neutral-400 hover:text-[#FF3D3D] transition-colors'
  const counterText = slides.length > 0 ? `${pad2(activeIndex + 1)} / ${pad2(slides.length)}` : null

  return (
    <main className="min-h-screen w-full bg-black text-white">
      {/* Mobile / tablet compact top bar */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 bg-black/90 backdrop-blur border-b border-white/10">
        <TransitionLink to="/projects" className={`${linkClass} justify-self-start`}>
          ← Projects
        </TransitionLink>
        <span className="font-clash font-medium text-base tracking-tight">{project.title}</span>
        <span className="justify-self-end font-sans text-xs tabular-nums text-neutral-400">
          {counterText}
        </span>
      </header>

      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-14 lg:pt-0">
        <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)_160px] xl:grid-cols-[260px_minmax(0,1fr)_190px] lg:gap-8 xl:gap-12 items-start">
          {/* Left column: sticky project title, summary, and metadata */}
          <aside className="py-8 lg:py-8 lg:sticky lg:top-0 lg:h-[100dvh] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex lg:flex-col lg:justify-between">
            <div>
              <TransitionLink to="/projects" className={`hidden lg:inline-flex items-center gap-2 ${linkClass}`}>
                ← Back to projects
              </TransitionLink>

              <h1 className="lg:mt-8 font-clash font-semibold text-4xl lg:text-3xl xl:text-4xl uppercase tracking-tight leading-[0.95] text-white">
                {project.title}
              </h1>

              {project.description && (
                <p className="mt-4 font-sans text-sm lg:text-[13px] xl:text-sm text-neutral-400 leading-relaxed max-w-xl">
                  {project.description}
                </p>
              )}

              {project.meta && project.meta.length > 0 && (
                <dl className="mt-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-x-6 gap-y-4">
                  {project.meta.map((item) => (
                    <div key={item.label}>
                      <dt className="font-sans text-[11px] text-neutral-400 tracking-wide">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 font-sans text-xs sm:text-[13px] text-neutral-100 font-medium">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <TransitionLink
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-clash font-semibold text-xs uppercase tracking-[0.16em] text-white hover:text-[#FF3D3D] transition-colors"
                >
                  Work with me →
                </TransitionLink>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-clash font-semibold text-xs uppercase tracking-[0.16em] text-white hover:text-[#FF3D3D] transition-colors"
                  >
                    Live site ↗
                  </a>
                )}
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-between pt-6 border-t border-white/10">
              <TransitionLink to={`/projects/${next.slug}`} className={linkClass}>
                Next: {next.title} →
              </TransitionLink>
            </div>
          </aside>

          {/* Center column: scrollable case study slides */}
          <div className="min-w-0 w-full lg:py-8">
            <div ref={slidesContainerRef} className="max-w-[1100px] mx-auto">
              {slides.length > 0 ? (
                slides.map(({ src, srcSet, width, height, alt }, i) => (
                  <Fragment key={src}>
                    <div
                      ref={(el) => {
                        slideRefs.current[i] = el
                      }}
                    >
                      <img
                        src={src}
                        srcSet={srcSet}
                        sizes="(min-width: 1640px) 1100px, (min-width: 1024px) calc(100vw - 470px), 100vw"
                        width={width}
                        height={height}
                        alt={alt ?? `${project.title} case study, slide ${i + 1} of ${slides.length}`}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="block w-full h-auto"
                      />
                    </div>
                    {project.motion && i + 1 === project.motion.insertAfter && (
                      <MotionSection motion={project.motion} />
                    )}
                    {story?.[i + 1]}
                  </Fragment>
                ))
              ) : (
                <p className="py-40 text-center text-neutral-400 font-sans">Case study coming soon.</p>
              )}

              <div className="flex flex-col items-center gap-6 py-16 mt-4 border-t border-white/10 text-center">
                <p className="font-clash font-medium text-2xl sm:text-3xl tracking-tight">
                  Have a project in mind?
                </p>
                <TransitionLink
                  to="/contact"
                  className="bg-white text-black font-clash font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 hover:bg-[#FF3D3D] hover:text-white transition-colors"
                >
                  Work with me
                </TransitionLink>
              </div>

              <nav className="flex items-center justify-between gap-4 py-12 border-t border-white/10">
                <TransitionLink to="/projects" className={linkClass}>
                  ← All projects
                </TransitionLink>
                <TransitionLink to={`/projects/${next.slug}`} className={linkClass}>
                  Next: {next.title} →
                </TransitionLink>
              </nav>
            </div>
          </div>

          {/* Right column: sticky thumbnail minimap with smoothly gliding active frame */}
          <aside
            aria-label="Slide previews"
            className="hidden lg:flex lg:sticky lg:top-0 lg:h-[100dvh] lg:py-8 lg:items-end lg:justify-end"
          >
            {slides.length > 0 && (
              <div
                ref={railRef}
                className="relative w-full max-h-[calc(100dvh-4rem)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1"
              >
                <div className="relative">
                  <ol className="flex flex-col items-end gap-2">
                    {slides.map(({ src, thumb }, i) => {
                      const isActive = i === activeIndex
                      return (
                        <li key={src} className="flex items-center justify-end w-full">
                          <button
                            ref={(el) => {
                              thumbRefs.current[i] = el
                            }}
                            type="button"
                            onClick={() => jumpToSlide(i)}
                            aria-label={`Jump to slide ${i + 1} of ${slides.length}`}
                            aria-current={isActive ? 'true' : undefined}
                            className={`group relative block w-[88px] xl:w-[104px] h-[52px] xl:h-[60px] shrink-0 overflow-hidden rounded-[3px] border border-white/10 transition-opacity duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                              isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80 hover:border-white/30'
                            }`}
                          >
                            <img
                              src={thumb}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="block w-full h-full object-cover object-center"
                            />
                          </button>
                        </li>
                      )
                    })}
                  </ol>

                  <div
                    ref={indicatorRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 flex items-center justify-end gap-3 will-change-transform"
                  >
                    <span className="font-sans text-[11px] tabular-nums tracking-tight whitespace-nowrap text-neutral-200">
                      {counterText}
                    </span>
                    <div className="w-[88px] xl:w-[104px] h-[52px] xl:h-[60px] rounded-[3px] border border-white shadow-[0_0_0_1px_rgba(255,255,255,0.28)]" />
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
