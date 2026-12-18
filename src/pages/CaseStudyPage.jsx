import { Fragment, useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { TransitionLink, usePageTransition } from '../components/PageTransitionContext'
import { getSlides, projects } from '../data/projects'
import MotionSection from '../components/MotionSection'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug && p.caseStudy)
  if (!project) return <Navigate to="/projects" replace />
  return <CaseStudy key={project.slug} project={project} />
}

// One continuous column of slides, stacked edge to edge like a Behance project.
function CaseStudy({ project }) {
  const slides = getSlides(project.slug)
  const studies = projects.filter((p) => p.caseStudy)
  const next = studies[(studies.findIndex((p) => p.slug === project.slug) + 1) % studies.length]
  const { navigateWithTransition } = usePageTransition()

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

  const linkClass = 'font-clash font-semibold text-sm uppercase hover:text-[#FF3D3D] transition-colors'

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <header className="fixed top-0 inset-x-0 z-50 h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-8 bg-black/90 backdrop-blur border-b border-white/10">
        <TransitionLink to="/projects" className={`${linkClass} justify-self-start`}>
          ← Projects
        </TransitionLink>
        <h1 className="font-clash font-medium text-lg sm:text-2xl">{project.title}</h1>
        <span />
      </header>

      <div className="pt-14 max-w-[1400px] mx-auto">
        {slides.length > 0 ? (
          slides.map((src, i) => (
            <Fragment key={src}>
              <img
                src={src}
                alt={`${project.title} case study, slide ${i + 1} of ${slides.length}`}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="block w-full h-auto"
              />
              {project.motion && i + 1 === project.motion.insertAfter && <MotionSection motion={project.motion} />}
            </Fragment>
          ))
        ) : (
          <p className="py-40 text-center text-neutral-400 font-sans">Case study coming soon.</p>
        )}
      </div>

      <nav className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 px-4 sm:px-8 py-12 border-t border-white/10">
        <TransitionLink to="/projects" className={linkClass}>
          ← All projects
        </TransitionLink>
        <TransitionLink to={`/projects/${next.slug}`} className={linkClass}>
          Next: {next.title} →
        </TransitionLink>
      </nav>
    </main>
  )
}
