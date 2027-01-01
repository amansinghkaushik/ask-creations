import { getSlides, projects } from './projects'

const project = (slug) => projects.find((item) => item.slug === slug)
// A project card with a chosen case study slide as its picture.
const work = (slug, slide, text) => {
  const { src, srcSet } = getSlides(slug)[slide] ?? {}
  return { ...project(slug), ...(src && { img: src, srcSet }), text }
}

const terms = {
  question: 'How do payments work?',
  answer: 'For projects, I typically ask for 50% in advance, with the rest paid across agreed milestones. Prices for clients in India and overseas are set separately, and you can switch the currency at the top of the page.',
}
const timeZones = {
  question: 'Do you work with clients outside India?',
  answer: 'Yes. Pawffy was for a client in the US, who came back with a second project. I work Monday to Friday, 9:00 AM to 6:00 PM IST (UTC+5:30), and reply over Slack or email.',
}
const notSure = {
  question: 'What if I am not sure what I need?',
  answer: 'Most clients are unsure at the start. Tell me about your business, your audience, your competitors and any designs you like, and I will suggest what to make first.',
}

const revisions = { question: 'How many revisions are included?', answer: 'You get 2 revision rounds per milestone stage.' }

// One page per priority service, at /services/<slug>. Starting prices are in currency.js.
// Every claim here comes from Aman: see the notes in my-site/experience.md before changing one.
export const servicePages = [
  {
    slug: 'app-design',
    name: 'App Design',
    schemaType: 'Mobile app design',
    eyebrow: 'Freelance app designer',
    heading: 'Mobile app design, from first flow to finished app',
    intro: 'I design iOS and Android apps for founders and product teams, and I can build them too. I come from an engineering background, so I look for where an app is losing people before I change how it looks.',
    startScope: 'for one complete task in your app, up to 10 app pages',
    guide: { to: '/blog/freelance-app-designer-cost', text: 'See what you get for that price' },
    story: {
      title: 'Why I made my own app',
      text: [
        'I needed a weight and calorie tracker and could not find one I liked. The apps I tried were crowded with features and paywalls, they looked boring, and nothing about them made me want to log every day. People around me had the same problem.',
        'So I made Metric, where one button logs either weight or food. The weight dial took 11 rounds because the first one felt generic. When people tested the app, logging food was too slow and their workouts did not count, so I added a barcode scanner and health app sync.',
      ],
      more: { to: '/blog/app-design-before-development', text: 'When to pay for app design before you build' },
    },
    deliverables: [
      { title: 'User flows', text: 'The path from first open to the main task, mapped before I design any pages.' },
      { title: 'Every app page', text: 'Designed in Figma, including how it looks while loading, when it\'s empty and when something goes wrong.' },
      { title: 'Design system', text: 'Colours, text styles, spacing and reusable parts, so new pages match the old ones.' },
      { title: 'Try it on your phone', text: 'Your pages linked together, so you can tap through the app before anyone builds it.' },
    ],
    extras: 'animation and building the app.',
    work: [
      work('metric', 0, 'My own weight and calorie tracker. I designed it in Figma and built it in React Native.'),
      work('pawffy', 0, 'Nearly 200 phone screens, including light and dark versions, for pet owners and the people who care for their pets.'),
      work('clubhouse', 0, 'A concept app where musicians, filmmakers and artists find people to work with.'),
    ],
    faqs: [
      { question: 'Do you design for both iOS and Android?', answer: 'Yes. Metric, for example, was built for Android and also runs on iPhone.' },
      { question: 'Can you improve an app that already exists?', answer: 'Yes. Send me a link or some screenshots and tell me where people get stuck. I look at the flow first, then the pages.' },
      revisions,
      notSure,
      timeZones,
      terms,
    ],
  },
  {
    slug: 'web-design',
    name: 'Web Design',
    schemaType: 'Web design',
    eyebrow: 'Freelance web designer',
    heading: 'Website design for startups and growing companies',
    intro: 'I design websites and landing pages, and I can build them too, so you can work with one person from the first idea to the live site. I start with where visitors get stuck, then work on how the pages look.',
    startScope: 'for up to 5 pages, phone layout included',
    story: {
      title: 'One prompt instead of five pages',
      text: [
        'From July to October 2026 I was Creative Head Intern at LafLabs, the company behind M-World, working directly with its founder, Harsh Jhankra. The internship was extended for good performance.',
        'People had to fill in a five-page form before M-World could start on their business. I designed a flow that replaced it with a single prompt. The AI asks follow-up questions only when it needs to.',
      ],
    },
    deliverables: [
      { title: 'Page structure', text: 'What each page has to say, and in what order, agreed before the visual design starts.' },
      { title: 'Visual design', text: 'Every page designed in Figma around your brand and your content.' },
      { title: 'Phone layout', text: 'A basic phone layout is part of every website project.' },
    ],
    extras: 'motion design and building the site.',
    work: [
      work('mworld', 0, 'Landing page, product design and visual system for an AI platform that builds businesses.'),
      work('sundarban', 0, 'A platform for checking the evidence behind forest carbon credits. I designed and built the frontend for the Smart India Hackathon.'),
      work('clubhouse', 3, 'A concept website and app where creative people find work and each other.'),
    ],
    faqs: [
      { question: 'How long does a website take?', answer: 'Usually 3 to 6 weeks from kick-off to final delivery, depending on how complex it is. If your deadline is too tight to do the work properly, I will tell you early.' },
      { question: 'Can you redesign my current website?', answer: 'Yes. Send me the link and tell me what is not working. I look at where visitors drop off first, then at the design.' },
      revisions,
      notSure,
      timeZones,
      terms,
    ],
  },
  {
    slug: 'branding',
    name: 'Branding',
    schemaType: 'Brand identity design',
    eyebrow: 'Freelance brand designer',
    heading: 'Brand identity design for new companies and products',
    intro: 'I design the logo, colours, type and guidelines for your brand. I also design apps and websites, so I can carry the same brand through to your product.',
    startScope: 'for a logo, colours, type and guidelines',
    story: {
      title: 'One brand, from logo to app',
      text: [
        'For Pawffy, a pet care marketplace, I did the branding and the whole app. A paw print sits on the A in the logo, and the same orange marks the main buttons in the app.',
        'At LafLabs, the company behind M-World, I was Creative Head Intern from July to October 2026. I created the M-World brand identity, including cards and documents, and built the design system for the product.',
      ],
    },
    deliverables: [
      { title: 'Logo and app icon', text: 'A main logo, plus smaller versions for app icons, favicons and profile pictures.' },
      { title: 'Colours and type', text: 'A palette and typefaces that work on screen and in print.' },
      { title: 'Visual style', text: 'The images, shapes and layouts that go with the logo.' },
      { title: 'Brand guidelines', text: 'Rules and examples your team can follow when I am not there.' },
    ],
    work: [
      work('pawffy', 6, 'Logo, colours and type for a pet care marketplace, carried through to the app.'),
      work('mworld', 4, 'Brand identity for an AI platform, from business cards to product screens.'),
      work('clubhouse', 5, 'Logo, type and colours for a concept app for creative people.'),
    ],
    faqs: [
      { question: 'How long does a brand identity take?', answer: 'Usually 3 to 6 weeks from kick-off to final delivery, depending on the scope.' },
      revisions,
      { question: 'What kind of work do you turn down?', answer: 'Projects that have to be finished in a day. If you want to be the next Apple, the budget and the time have to match the ambition.' },
      notSure,
      timeZones,
      terms,
    ],
  },
]
