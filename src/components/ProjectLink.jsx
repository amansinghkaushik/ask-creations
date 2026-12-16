import { TransitionLink } from './PageTransitionContext'

// Case studies open inside the site; other projects open their live URL in a new tab.
export default function ProjectLink({ project, className, children }) {
  if (project.caseStudy) {
    return (
      <TransitionLink to={`/projects/${project.slug}`} className={className}>
        {children}
      </TransitionLink>
    )
  }
  return (
    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
