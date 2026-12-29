import { getSlides, projects } from './projects'

const project = (slug) => projects.find((item) => item.slug === slug)
// A project card with a chosen case study slide as its picture.
const work = (slug, slide, text) => {
  const { src, srcSet } = getSlides(slug)[slide] ?? {}
  return { ...project(slug), ...(src && { img: src, srcSet }), text }
}

const terms = {
  question: 'How do payments work?',
  answer: 'For projects, I typically ask for 50% in advance, with the rest paid across agreed milestones. Retainers are billed monthly. You can switch the currency at the top of the page; prices are converted from Indian rupees.',
}
const timeZones = {
  question: 'How do we work together across time zones?',
  answer: 'I work Monday to Friday, 9:00 AM to 6:00 PM IST (UTC+5:30), and keep things moving over Slack or email, so you do not need to be online at the same time as me.',
}

// One page per priority service, at /services/<slug>.
export const servicePages = [
  {
    slug: 'app-design',
    name: 'App Design',
    schemaType: 'Mobile app design',
    eyebrow: 'Freelance app designer',
    heading: 'Mobile app design that feels obvious to use',
    intro: 'I design iOS and Android apps for founders and product teams, from the first user flow to a finished interface. You work directly with me, wherever you are based.',
    deliverables: [
      { title: 'User flows', text: 'The path from first open to the main task, mapped before any screen is drawn.' },
      { title: 'Interface design', text: 'Every screen designed in Figma, including the empty, error and loading moments.' },
      { title: 'Design system', text: 'Colour, type, spacing and reusable components, so new screens stay consistent.' },
      { title: 'Prototype', text: 'A clickable version you can test, share with your team or show to investors.' },
    ],
    work: [
      work('metric', 0, 'A weight and calorie tracker I designed in Figma, then built in React Native.'),
      work('pawffy', 0, 'A pet care platform with two connected apps, one for pet parents and one for providers.'),
      work('clubhouse', 0, 'A concept for musicians, filmmakers and artists to find people to work with.'),
    ],
    faqs: [
      { question: 'Do you design for both iOS and Android?', answer: 'Yes. I design one clear experience and adapt it where each platform expects something different, such as navigation and system controls.' },
      { question: 'Can you improve an app that already exists?', answer: 'Yes. Send me a link or some screenshots and tell me where people get stuck. We can start with the screens that matter most.' },
      timeZones,
      terms,
    ],
  },
  {
    slug: 'web-design',
    name: 'Web Design',
    schemaType: 'Web design',
    eyebrow: 'Freelance web designer',
    heading: 'Web design that makes your offer clear',
    intro: 'I design websites and landing pages for startups and growing companies. The goal is simple: visitors understand what you do, trust it, and know what to do next.',
    deliverables: [
      { title: 'Page structure', text: 'What each page has to say, and in what order, agreed before the visual design starts.' },
      { title: 'Visual design', text: 'A distinct look for your site, designed in Figma around your brand and content.' },
      { title: 'Phone and desktop layouts', text: 'Both designed on purpose, so the phone version is never an afterthought.' },
      { title: 'Motion direction', text: 'Where movement helps tell the story, and where it should stay out of the way.' },
    ],
    work: [
      work('mworld', 0, 'Website, product design and visual system for an AI business platform.'),
      work('sundarban', 0, 'A live website you can open and explore.'),
      work('clubhouse', 3, 'A concept website and app for a creative collaboration platform.'),
    ],
    faqs: [
      { question: 'How long does a website take?', answer: 'A standard web design project typically takes 3 to 6 weeks from kick-off to final delivery, depending on how complex it is.' },
      { question: 'Can you redesign my current website?', answer: 'Yes. Send me the link and tell me what it should do better. I look at what is worth keeping before suggesting a new direction.' },
      timeZones,
      terms,
    ],
  },
  {
    slug: 'branding',
    name: 'Branding',
    schemaType: 'Brand identity design',
    eyebrow: 'Freelance brand designer',
    heading: 'Brand identity design with a point of view',
    intro: 'I create brand identities for new companies and products: a logo, colours, type and a visual language that hold together everywhere people meet you.',
    deliverables: [
      { title: 'Logo and icon', text: 'A main logo, plus the smaller versions you need for app icons, favicons and profile pictures.' },
      { title: 'Colour and type', text: 'A palette and typefaces chosen to work on screens as well as in print.' },
      { title: 'Visual language', text: 'The image style, shapes and layouts that make your brand recognisable without the logo.' },
      { title: 'Brand guidelines', text: 'Clear rules and examples, so your team and partners can apply the brand without guessing.' },
    ],
    work: [
      work('clubhouse', 5, 'A logo, type and colour direction for a creative collaboration concept.'),
      work('pawffy', 6, 'Branding for a pet care platform, from app icon to interface.'),
      work('mworld', 4, 'A visual system for an AI business platform, from colour to product screens.'),
    ],
    faqs: [
      { question: 'How long does a brand identity take?', answer: 'A standard brand identity typically takes 3 to 6 weeks from kick-off to final delivery, depending on the scope.' },
      { question: 'How many revisions are included?', answer: 'Each project includes 2 revision rounds per milestone stage.' },
      timeZones,
      terms,
    ],
  },
]
