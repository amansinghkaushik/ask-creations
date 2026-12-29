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
import CaseStudyPage from './pages/CaseStudyPage'
import Preloader from './components/Preloader'
import { PageTransitionProvider } from './components/PageTransitionContext'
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

export default function App() {
  const { pathname } = useLocation()
  // Only run the preloader on initial entry at '/'; returning from other routes skips it.
  const [heroReady, setHeroReady] = useState(() => import.meta.env.SSR || pathname !== '/')
  const [preloaderFinished, setPreloaderFinished] = useState(() => import.meta.env.SSR || pathname !== '/')

  return (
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
              onPreloaderComplete={() => setPreloaderFinished(true)}
            />
          }
        />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageTransitionProvider>
  )
}

