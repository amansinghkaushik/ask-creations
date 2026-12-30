import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import FooterSection from '../components/FooterSection'

const EMAIL = 'aman@askcreations.studio'

const sections = [
  {
    title: 'Who runs this site',
    text: ['Ask Creations is run by Aman Kaushik, a designer based in Delhi NCR, India. For anything about your data, email me at the address below.'],
  },
  {
    title: 'When you contact me',
    text: [
      'The contact form collects your name, email address, message and any files you attach. I use them only to reply to you and discuss your project. The form is delivered to my inbox by Resend, an email service.',
      'To block spam, the form also checks your IP address for a few minutes. It is not added to your message.',
      'If you email me or message me on WhatsApp instead, those services handle your message under their own policies.',
    ],
  },
  {
    title: 'Cookies and analytics',
    text: [
      'I use Google Analytics to understand how visitors use this site, such as which pages they view and when a contact form message is sent. It never receives what you write in the form. It sets analytics cookies only if you allow them in the cookie banner.',
      'If you decline, no analytics cookies are set. Google may still receive basic signals without cookies, such as that a page was opened.',
      'CookieHub shows the banner and remembers your choice. You can change it at any time with the shield button in the bottom corner. Your browser also remembers, until you close the tab, that the opening animation has played.',
      'If you pick a currency for prices, your browser remembers it. Before that, the site guesses one from your device\u2019s time zone. That guess stays in your browser.',
    ],
  },
  {
    title: 'Services that help run this site',
    text: ['Vercel hosts the site and Fontshare provides its fonts. Like any web service, they receive technical details such as your IP address when a page loads. These companies, along with Resend, Google and CookieHub, may process data outside your country.'],
  },
  {
    title: 'How long I keep your message',
    text: ['I keep messages for as long as I need them to reply and to work with you. You can ask me to delete yours at any time.'],
  },
  {
    title: 'Your choices',
    text: ['You can ask what data I hold about you, and ask me to correct or delete it. I do not sell your data or use it for advertising.'],
  },
]

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="min-h-screen w-full bg-white text-black overflow-x-hidden">
      <Navbar />
      <article className="pt-28 sm:pt-36 md:pt-40 pb-20 md:pb-28 px-4 sm:px-8 max-w-3xl mx-auto">
        <h1 className="font-clash font-medium text-5xl sm:text-7xl leading-[0.95] tracking-tight">Privacy policy</h1>
        <p className="font-sans text-sm text-neutral-500 mt-5">Last updated: 30 December 2026</p>

        {sections.map(({ title, text }) => (
          <section key={title} className="mt-10">
            <h2 className="font-clash font-medium text-2xl tracking-tight">{title}</h2>
            {text.map((paragraph) => (
              <p key={paragraph} className="font-sans text-base text-neutral-700 leading-relaxed mt-3">{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="font-clash font-medium text-2xl tracking-tight">Contact</h2>
          <p className="font-sans text-base text-neutral-700 leading-relaxed mt-3">
            <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 hover:text-[#FF3D3D] transition-colors">{EMAIL}</a>
          </p>
        </section>
      </article>
      <FooterSection />
    </main>
  )
}
