import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ManifestoSection from './components/ManifestoSection'
import CreativitySection from './components/CreativitySection'
import ShowcaseSection from './components/ShowcaseSection'
import ServicesSection from './components/ServicesSection'
import HighlightsSection from './components/HighlightsSection'
import ProcessSection from './components/ProcessSection'
import BrandStorySection from './components/BrandStorySection'
import AboutSection from './components/AboutSection'
// import TestimonialsSection from './components/TestimonialsSection'
import FAQSection from './components/FAQSection'
import PricingSection from './components/PricingSection'
import FooterSection from './components/FooterSection'
import ContactPage from './pages/ContactPage'
import ProjectsPage from './pages/ProjectsPage'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import CaseStudyPage from './pages/CaseStudyPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import PrivacyPage from './pages/PrivacyPage'
import Preloader from './components/Preloader'
import { PageTransitionProvider } from './components/PageTransitionContext'
import { CurrencyProvider } from './components/CurrencyContext'
import PageMeta from './components/PageMeta'
import NotFoundPage from './pages/NotFoundPage'

function HomePage({ heroReady, preloaderFinished, onStartWipe, onPreloaderComplete }) {
  return (
    <main className="min-h-screen w-full bg-white relative">
      {/* Preloader — sits above everything, fires heroReady on wipe start and unmounts on complete */}
      {!preloaderFinished && (
        <Preloader
          onStartWipe={onStartWipe}
          onComplete={onPreloaderComplete}
        />
      )}

      <Navbar />
      <HeroSection ready={heroReady} />
      <CreativitySection />
      <ShowcaseSection />
      <ManifestoSection />
      <ServicesSection />
      <HighlightsSection />
      <ProcessSection />
      <BrandStorySection />
      <PricingSection />
      <AboutSection />
      {/* <TestimonialsSection /> */}
      <FAQSection />
      <FooterSection />
    </main>
  )
}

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
            <HomePage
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
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageTransitionProvider>
    </CurrencyProvider>
  )
}

