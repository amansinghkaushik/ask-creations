import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import ManifestoSection from '../components/ManifestoSection'
import CreativitySection from '../components/CreativitySection'
import ShowcaseSection from '../components/ShowcaseSection'
import ServicesSection from '../components/ServicesSection'
import HighlightsSection from '../components/HighlightsSection'
import ProcessSection from '../components/ProcessSection'
import BrandStorySection from '../components/BrandStorySection'
import AboutSection from '../components/AboutSection'
// import TestimonialsSection from '../components/TestimonialsSection'
import FAQSection from '../components/FAQSection'
import PricingSection from '../components/PricingSection'
import FooterSection from '../components/FooterSection'
import Preloader from '../components/Preloader'

export default function HomePage({ heroReady, preloaderFinished, onStartWipe, onPreloaderComplete }) {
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
