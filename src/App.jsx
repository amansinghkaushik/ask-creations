import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { PageTransitionProvider } from './components/PageTransitionContext'
import { CurrencyProvider } from './components/CurrencyContext'
import PageMeta from './components/PageMeta'
import { pages } from './pages'

const INTRO_KEY = 'ask-intro-played'

// The intro runs once per visit, only on entry at '/', and never for people who prefer reduced motion.
function shouldSkipIntro(pathname) {
  if (import.meta.env.SSR || pathname !== '/') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

function rememberIntro() {
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    // Storage can be blocked; the intro then simply plays again next time.
  }
}

export default function App() {
  const { pathname } = useLocation()
  const [heroReady, setHeroReady] = useState(() => shouldSkipIntro(pathname))
  const [preloaderFinished, setPreloaderFinished] = useState(() => shouldSkipIntro(pathname))

  return (
    <CurrencyProvider>
    <PageTransitionProvider>
      <PageMeta />
      <Routes>
        <Route
          path="/"
          element={
            <pages.Home
              heroReady={heroReady}
              preloaderFinished={preloaderFinished}
              onStartWipe={() => setHeroReady(true)}
              onPreloaderComplete={() => {
                rememberIntro()
                setPreloaderFinished(true)
              }}
            />
          }
        />
        <Route path="/projects" element={<pages.Projects />} />
        <Route path="/projects/:slug" element={<pages.CaseStudy />} />
        <Route path="/services" element={<pages.Services />} />
        <Route path="/services/:slug" element={<pages.ServiceDetail />} />
        <Route path="/contact" element={<pages.Contact />} />
        <Route path="/blog" element={<pages.Blog />} />
        <Route path="/blog/:slug" element={<pages.BlogPost />} />
        <Route path="/privacy" element={<pages.Privacy />} />
        <Route path="*" element={<pages.NotFound />} />
      </Routes>
    </PageTransitionProvider>
    </CurrencyProvider>
  )
}

