import { lazy, Suspense, useState } from 'react'
import { matchPath } from 'react-router-dom'

// Each page is its own download, so a visitor only gets the code for the page they open.
function lazyPage(load) {
  let Loaded = null
  const Lazy = lazy(load)

  function Page(props) {
    // Already fetched in almost every case. The choice is fixed per visit so the page never restarts.
    const [Component] = useState(() => Loaded ?? Lazy)
    return (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Component {...props} />
      </Suspense>
    )
  }
  Page.preload = async () => {
    Loaded ??= (await load()).default
  }
  return Page
}

export const pages = {
  Home: lazyPage(() => import('./HomePage')),
  Projects: lazyPage(() => import('./ProjectsPage')),
  CaseStudy: lazyPage(() => import('./CaseStudyPage')),
  Services: lazyPage(() => import('./ServicesPage')),
  ServiceDetail: lazyPage(() => import('./ServiceDetailPage')),
  Contact: lazyPage(() => import('./ContactPage')),
  Blog: lazyPage(() => import('./BlogPage')),
  BlogPost: lazyPage(() => import('./BlogPostPage')),
  Privacy: lazyPage(() => import('./PrivacyPage')),
  NotFound: lazyPage(() => import('./NotFoundPage')),
}

// Same paths as the routes in App.jsx.
const paths = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/projects/:slug', 'CaseStudy'],
  ['/services', 'Services'],
  ['/services/:slug', 'ServiceDetail'],
  ['/contact', 'Contact'],
  ['/blog', 'Blog'],
  ['/blog/:slug', 'BlogPost'],
  ['/privacy', 'Privacy'],
]
const nameFor = (pathname) => paths.find(([pattern]) => matchPath(pattern, pathname))?.[1] ?? 'NotFound'

export const preloadPage = (pathname) => pages[nameFor(pathname)].preload()
export const preloadAllPages = () => Promise.all(Object.values(pages).map((page) => page.preload()))

// The source file behind a path, used at build time to find its script.
export const pageFile = (pathname) => `src/pages/${nameFor(pathname)}Page.jsx`
