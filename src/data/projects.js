import sundarbanImg from '../assets/sundarban.png'
import pawwfyImg from '../assets/pawwfy.png'
import mworldImg from '../assets/mworld.png'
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
  { slug: 'clubhouse', title: 'Clubhouse', img: getSlides('clubhouse')[0], alt: 'Clubhouse creative collaboration app', caseStudy: true },
  { slug: 'mworld', title: 'M-World', img: mworldImg, alt: 'M-World mockup', caseStudy: true, liveUrl: 'https://mworld.tech' },
  { slug: 'pawffy', title: 'Pawffy', img: pawwfyImg, alt: 'Pawffy mockup', caseStudy: true },
  { slug: 'sundarban', title: 'Sundarban', img: sundarbanImg, alt: 'Sundarban mockup', liveUrl: 'https://sundarban-portfolio.vercel.app' },
]
