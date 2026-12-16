import sundarbanImg from '../assets/sundarban.png'
import pawwfyImg from '../assets/pawwfy.png'
import mworldImg from '../assets/mworld.png'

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
  { slug: 'clubhouse', title: 'Clubhouse', img: getSlides('clubhouse')[0], alt: 'Clubhouse creative collaboration app', caseStudy: true },
  { slug: 'mworld', title: 'M-World', img: mworldImg, alt: 'M-World mockup', caseStudy: true, liveUrl: 'https://mworld.tech' },
  { slug: 'pawffy', title: 'Pawffy', img: pawwfyImg, alt: 'Pawffy mockup', caseStudy: true },
  { slug: 'sundarban', title: 'Sundarban', img: sundarbanImg, alt: 'Sundarban mockup', liveUrl: 'https://sundarban-portfolio.vercel.app' },
]
