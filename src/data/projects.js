import sundarbanImg from '../assets/sundarban.webp'
import pawwfyImg from '../assets/pawwfy.webp'
import mworldImg from '../assets/mworld.webp'
import metricMotion from '../assets/metric/metric-motion.mp4'
import metricPoster from '../assets/metric/metric-motion-poster.jpg'

// Every image inside src/assets/case-studies/<slug>/ becomes a slide, ordered by file name.
const slideFiles = import.meta.glob('../assets/case-studies/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

export function getSlides(slug) {
  return Object.keys(slideFiles)
    .filter((path) => path.includes(`/case-studies/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => slideFiles[path])
}

// Order here is the order on the home page and the Projects page.
export const projects = [
  {
    slug: 'metric',
    title: 'Metric',
    img: getSlides('metric')[0],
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
    img: getSlides('clubhouse')[0],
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
  },
  { slug: 'sundarban', title: 'Sundarban', img: sundarbanImg, alt: 'Sundarban mockup', liveUrl: 'https://sundarban-portfolio.vercel.app' },
]
