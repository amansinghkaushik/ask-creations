import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { CurrencyNote, CurrencySwitcher, useCurrency } from '../components/CurrencyContext'
import FAQSection from '../components/FAQSection'
import FooterSection from '../components/FooterSection'
import { TransitionLink } from '../components/PageTransitionContext'
import ProjectLink from '../components/ProjectLink'
import { START_PRICES } from '../data/currency'
import { SITE_URL } from '../data/pageMeta'
import { cardImage } from '../data/projects'
import { servicePages } from '../data/servicePages'
import NotFoundPage from './NotFoundPage'

const steps = [
  { title: 'Talk', text: 'A 15-minute call about your vision, your audience and your competitors. Bring any designs you like.' },
  { title: 'Scope', text: 'A written list of what you get, the milestones and the price. If your deadline is too tight, I will say so here.' },
  { title: 'Design', text: 'You see the work at each milestone and get 2 revision rounds per stage. Clear, honest feedback helps most here.' },
  { title: 'Handover', text: 'Organised Figma files for your team or developer, or the finished build if we agreed on one.' },
]

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { price } = useCurrency()
  const page = servicePages.find((item) => item.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!page) return <NotFoundPage />

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.heading,
    serviceType: page.schemaType,
    description: page.intro,
    url: `${SITE_URL}/services/${page.slug}`,
    areaServed: 'Worldwide',
    provider: { '@type': 'ProfessionalService', name: 'Ask Creations', url: `${SITE_URL}/` },
  }

  return (
    <main className="min-h-screen w-full bg-white text-black overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />

      <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <header className="pt-28 sm:pt-36 md:pt-40 pb-16 md:pb-24">
          <p className="font-clash font-medium text-base text-neutral-600">{page.eyebrow}</p>
          <h1 className="font-clash font-medium text-4xl sm:text-6xl lg:text-7xl leading-[1] tracking-tight text-balance max-w-4xl mt-3">
            {page.heading}
          </h1>
          <p className="font-sans text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl mt-6">{page.intro}</p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 mt-8">
            <TransitionLink to="/contact" className="bg-black text-white font-clash font-semibold text-sm px-7 py-4 hover:bg-[#FF3D3D] transition-colors">
              Discuss your project
            </TransitionLink>
            <div>
              <div className="flex items-center gap-2.5">
                <p className="font-sans text-sm text-neutral-700">From <strong className="font-clash font-semibold text-2xl text-black">{price(START_PRICES[page.slug])}</strong></p>
                <CurrencySwitcher />
              </div>
              <p className="font-sans text-sm text-neutral-700 mt-1">{page.startScope}</p>
            </div>
          </div>
          {page.guide && (
            <TransitionLink to={page.guide.to} className="inline-block font-sans text-sm underline underline-offset-4 mt-5 hover:text-[#FF3D3D] transition-colors">
              {page.guide.text}
            </TransitionLink>
          )}
          <CurrencyNote className="font-sans text-xs text-neutral-500 mt-4" />
        </header>

        <section className="pb-16 md:pb-24">
          <h2 className="font-clash font-medium text-3xl sm:text-4xl tracking-tight">Selected work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-8">
            {page.work.map((item, i) => (
              <ProjectLink key={item.slug} project={item} className="group block">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                  <img
                    {...cardImage(item)}
                    sizes="(min-width: 768px) 31vw, 92vw"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-sans font-semibold text-xl tracking-tight mt-4 group-hover:text-[#FF3D3D] transition-colors">{item.title}</h3>
                <p className="font-sans text-sm text-neutral-600 leading-relaxed mt-1">{item.text}</p>
              </ProjectLink>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 md:py-24 border-t border-neutral-200">
          <h2 className="lg:col-span-4 font-clash font-medium text-3xl sm:text-4xl tracking-tight">{page.story.title}</h2>
          <div className="lg:col-span-8 max-w-2xl space-y-5 font-sans text-base sm:text-lg text-neutral-700 leading-relaxed">
            {page.story.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {page.story.more && (
              <TransitionLink to={page.story.more.to} className="inline-block text-sm text-black underline underline-offset-4 hover:text-[#FF3D3D] transition-colors">
                {page.story.more.text}
              </TransitionLink>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 md:py-24 border-t border-neutral-200">
          <h2 className="lg:col-span-4 font-clash font-medium text-3xl sm:text-4xl tracking-tight">What you get</h2>
          <div className="lg:col-span-8">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {page.deliverables.map(({ title, text }) => (
                <div key={title}>
                  <dt className="font-sans font-semibold text-lg">{title}</dt>
                  <dd className="font-sans text-base text-neutral-600 leading-relaxed mt-1">{text}</dd>
                </div>
              ))}
            </dl>
            {page.extras && (
              <p className="font-sans text-base text-neutral-600 leading-relaxed mt-10 pt-6 border-t border-neutral-200">
                <strong className="font-semibold text-black">Available as extras, quoted up front:</strong> {page.extras}
              </p>
            )}
          </div>
        </section>
      </div>

      <section className="bg-black text-white px-4 sm:px-8 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="max-w-[1312px] mx-auto">
          <h2 className="font-clash font-medium text-3xl sm:text-4xl tracking-tight">How we work together</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {steps.map(({ title, text }, i) => (
              <li key={title}>
                <h3 className="font-clash font-medium text-xl">{i + 1}. {title}</h3>
                <p className="font-sans text-base text-neutral-400 leading-relaxed mt-2">{text}</p>
              </li>
            ))}
          </ol>
          <p className="font-sans text-base text-neutral-300 mt-12">
            Need more than one service?{' '}
            {servicePages.filter((item) => item !== page).map((item, i) => (
              <span key={item.slug}>
                {i > 0 && ' or '}
                <TransitionLink to={`/services/${item.slug}`} className="text-white underline underline-offset-4 hover:text-[#FF3D3D] transition-colors">
                  See {item.name.toLowerCase()}
                </TransitionLink>
              </span>
            ))}
          </p>
        </div>
      </section>

      <FAQSection key={page.slug} items={page.faqs} />
      <FooterSection />
    </main>
  )
}
