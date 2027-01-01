import { slideAlts } from './slideAlts'
import sundarbanImg from '../assets/sundarban.webp'
import pawwfyImg from '../assets/pawwfy.webp'
import mworldImg from '../assets/mworld.webp'
import pawwfySmall from '../assets/services/pawwfy-800.webp'
import mworldSmall from '../assets/cards/mworld-800.webp'
import sundarbanSmall from '../assets/cards/sundarban-800.webp'
import metricMotion from '../assets/metric/metric-motion.mp4'
import metricPoster from '../assets/metric/metric-motion-poster.jpg'

// Every image inside src/assets/case-studies/<slug>/ becomes a slide, ordered by file name.
const slideFiles = import.meta.glob('../assets/case-studies/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

// Smaller copies for phones and thumbnails: case-studies-small/<slug>/<name>-800.webp and -1280.webp.
// After adding a slide, add both sizes too; without them the full image is used.
const smallFiles = import.meta.glob('../assets/case-studies-small/*/*.webp', {
  eager: true,
  import: 'default',
})

export function getSlides(slug) {
  return Object.keys(slideFiles)
    .filter((path) => path.includes(`/case-studies/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path, i) => {
      const small = (width) =>
        smallFiles[path.replace('/case-studies/', '/case-studies-small/').replace(/\.\w+$/, `-${width}.webp`)]
      const src = slideFiles[path]
      const thumb = small(800) ?? src
      const srcSet = small(800) && small(1280) ? `${small(800)} 800w, ${small(1280)} 1280w, ${src} 2560w` : undefined
      return { src, thumb, srcSet, alt: slideAlts[slug]?.[i] }
    })
}

// Image attributes for a project card: a small file for phones, the full one for large screens.
export function cardImage({ img, srcSet }) {
  return { src: img, srcSet, sizes: srcSet && '(min-width: 1440px) 640px, (min-width: 640px) 48vw, 92vw' }
}

// Order here is the order on the home page and the Projects page.
export const projects = [
  {
    slug: 'metric',
    title: 'Metric',
    img: getSlides('metric')[0].src,
    srcSet: getSlides('metric')[0].srcSet,
    alt: 'Metric weight and calorie tracking app',
    caseStudy: true,
    description:
      'A weight and calorie tracker that treats both as equals. Weigh in with a tactile dial, log meals in two taps, and let workouts from Apple Health and Health Connect earn back calories.',
    meta: [
      { label: 'Client', value: 'Self-initiated' },
      { label: 'Category', value: 'Health & Fitness' },
      { label: 'Services', value: 'Product Design · React Native' },
      { label: 'Year', value: '2026' },
    ],
    // Live recording of the built app, shown after this many slides.
    motion: {
      insertAfter: 3,
      video: metricMotion,
      poster: metricPoster,
      accent: '#E7FF2A',
      eyebrow: 'Motion & interaction',
      title: 'Built, not just mocked up.',
      intro:
        'This is the working React Native build, recorded on a phone. Every transition, sheet and gesture below runs in the real app, designed in Figma first and then built to match.',
      details: [
        { title: 'Blur-and-fade transitions', text: 'Screens enter and switch with a soft blur and opacity fade, so moving between tabs feels continuous.' },
        { title: 'Glass, with an off switch', text: 'Frosted glass cards add depth. A Glass effects toggle gives older phones a faster, simpler look.' },
        { title: 'Rewards that feel earned', text: 'Streaks, holding maintenance and reaching goals open a reward pop-up that celebrates the moment.' },
        { title: 'One button, two habits', text: 'The + button logs weight or food, depending on the page you\u2019re on. A toggle switches between them.' },
        { title: 'Haptics and a ruler picker', text: 'Weight is set on a scrolling ruler with haptic feedback, plus steps for fine changes.' },
        { title: 'Gesture shortcuts', text: 'Swipe a weigh-in to delete it, and scrub the chart to read any day\u2019s weight and calories.' },
      ],
      chapters: [
        { at: 0, label: 'Launch' },
        { at: 1, label: 'Food' },
        { at: 8, label: 'Home' },
        { at: 20, label: 'Progress' },
        { at: 28, label: 'Swipe to delete' },
        { at: 31, label: 'Glass toggle' },
        { at: 34, label: 'Reminders & Apple Health' },
        { at: 37, label: 'Log weight' },
        { at: 46, label: 'Add a meal' },
      ],
    },
  },
  {
    slug: 'clubhouse',
    title: 'Clubhouse',
    img: getSlides('clubhouse')[0].src,
    srcSet: getSlides('clubhouse')[0].srcSet,
    alt: 'Clubhouse creative collaboration app',
    caseStudy: true,
    description:
      'A creative collaboration platform helping musicians, filmmakers, designers, and visual artists discover collaborators, find opportunities, and showcase their work.',
    meta: [
      { label: 'Client', value: 'Self-initiated' },
      { label: 'Category', value: 'Artist Collaboration' },
      { label: 'Services', value: 'Web & App Design' },
      { label: 'Year', value: '2026' },
    ],
  },
  {
    slug: 'mworld',
    title: 'M-World',
    img: mworldImg,
    srcSet: `${mworldSmall} 800w, ${mworldImg} 1438w`,
    alt: 'M-World mockup',
    caseStudy: true,
    liveUrl: 'https://mworld.tech',
    description:
      'An AI-powered autonomous business platform that turns a founder\u2019s idea into an operating workspace with connected departments, workflows, and AI agents.',
    meta: [
      { label: 'Client', value: 'M-World' },
      { label: 'Category', value: 'AI Autonomous Platform' },
      { label: 'Services', value: 'Product Design · Visual System' },
      { label: 'Year', value: '2026' },
    ],
  },
  {
    slug: 'pawffy',
    title: 'Pawffy',
    img: pawwfyImg,
    srcSet: `${pawwfySmall} 800w, ${pawwfyImg} 1024w`,
    alt: 'Pawffy mockup',
    caseStudy: true,
    description:
      'An all-in-one pet care platform connecting pet parents with trusted groomers, trainers, vets, walkers, and adoption services across customer and provider apps.',
    meta: [
      { label: 'Client', value: 'Pawffy' },
      { label: 'Category', value: 'Pet Services Platform' },
      { label: 'Services', value: 'Mobile UI · UX · Branding' },
      { label: 'Scope', value: 'Customer & Provider App' },
    ],
    // Text shown after the slide with that number. Every fact is from Aman: see my-site/experience.md.
    story: {
      3: [
        {
          title: 'Where the project started',
          text: [
            'Pawffy is a pet care app that connects pet owners with vets, groomers, walkers and trainers, and helps people adopt. When the client came to me, some screens already existed, but the layout and visual direction weren\u2019t what they wanted. Most of the flow was half finished, and nothing covered what happens when something goes wrong.',
            'I took what context I could from those screens and started the design from scratch.',
          ],
        },
        {
          title: 'Mapping it before drawing it',
          text: [
            'I mapped the user flows first. Pawffy has five user roles across two sides: pet owners looking for care, and the people who provide it. Each role needed a complete path through the app before I designed any pages.',
          ],
        },
      ],
      5: [
        {
          title: 'The new look',
          text: [
            'I chose bright orange because it feels warm and comforting, with some enthusiasm in it too. Black makes it stand out even more. The big, bold type carries the same energy as having a healthy pet.',
            'The cut-out animal photos are there because pet owners can relate to them. I wanted people to feel attached to the app and safe using it.',
            'Charcoal and white complete the palette, and the typefaces are Clash Display and Inter. Orange also marks the main actions, such as the button that moves a booking forward. I designed the app in light and dark mode.',
          ],
        },
      ],
      13: [
        {
          title: 'Booking was the hardest part',
          text: [
            'A walk, a grooming session and a vet visit don\u2019t need the same details. At first I didn\u2019t know what each service had to ask for, so I studied other apps and used AI to help with the research.',
            'I designed separate booking flows for vets, groomers, walkers, trainers and adoption. The vet booking goes one decision at a time:',
          ],
          steps: [
            'Choose the type of appointment and see its price',
            'Pick a date and time',
            'Select a saved pet, or add a new one',
            'Say why you\u2019re visiting, which symptoms the pet has and when they started',
            'Check the details before you pay',
          ],
          after: 'The vet gets the symptoms before the appointment, and the owner can go back and edit the details before paying.',
        },
      ],
      16: [
        {
          title: 'What I delivered',
          text: [
            'The project took eight weeks. I designed the logo, the visual identity and both sides of the app. That came to nearly 200 phone screens, including light and dark versions, and a Figma design system with more than 40 components.',
            'The same client later came back with a second project.',
          ],
        },
      ],
    },
  },
  { slug: 'sundarban', title: 'Sundarban', img: sundarbanImg, srcSet: `${sundarbanSmall} 800w, ${sundarbanImg} 1600w`, alt: 'Sundarban mockup', liveUrl: 'https://sundarban-portfolio.vercel.app' },
]
