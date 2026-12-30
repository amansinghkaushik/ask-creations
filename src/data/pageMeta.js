import { posts } from './posts'

// Title and description for each route. index.html repeats the home entry.
export const SITE_URL = 'https://askcreations.studio'

export const notFoundMeta = {
  title: 'Page not found | Ask Creations',
  description: 'This page does not exist or has moved.',
}

export const pageMeta = {
  '/blog': {
    title: 'Design Blog: Costs, Process & Apps | Ask Creations',
    description: 'Plain answers about app, web and brand design from Aman Kaushik, a freelance designer: what it costs, how it works and what to ask.',
  },
  ...Object.fromEntries(
    posts.map(({ slug, metaTitle, description }) => [
      `/blog/${slug}`,
      { title: metaTitle, description, type: 'article', image: `${SITE_URL}/blog/${slug}/share.jpg` },
    ]),
  ),
  '/': {
    title: 'Ask Creations | Brand, Product & Web Design Studio',
    description: 'Aman Kaushik designs brands, products and digital experiences. UI/UX, web and brand design from Delhi NCR, working worldwide.',
  },
  '/projects': {
    title: 'Design Projects & Case Studies | Ask Creations',
    description: 'Selected product, app, web and brand design work by Aman Kaushik, including Metric, Clubhouse, M-World and Pawffy.',
  },
  '/services': {
    title: 'UI/UX, Web & Brand Design Services | Ask Creations',
    description: 'Branding, app design, web design and more. Monthly design retainers and fixed-scope projects from Ask Creations.',
  },
  '/services/app-design': {
    title: 'Freelance Mobile App Designer | Ask Creations',
    description: 'iOS and Android app design for founders and product teams, by a designer who can build the app too. See Metric and Pawffy.',
    image: `${SITE_URL}/share/service-app-design.jpg`,
  },
  '/services/web-design': {
    title: 'Freelance Web Designer for Startups | Ask Creations',
    description: 'Websites and landing pages for startups, phone layout included. I can build the site too. Projects usually take 3 to 6 weeks.',
    image: `${SITE_URL}/share/service-web-design.jpg`,
  },
  '/services/branding': {
    title: 'Freelance Brand Identity Designer | Ask Creations',
    description: 'Logo, colours, type and brand guidelines for new companies and products, by the designer behind the Pawffy and M-World brands.',
    image: `${SITE_URL}/share/service-branding.jpg`,
  },
  '/contact': {
    title: 'Contact Ask Creations | Start a Design Project',
    description: 'Tell Aman Kaushik about your design project. Based in Delhi NCR, working remotely worldwide. Replies within one working day.',
  },
  '/privacy': {
    title: 'Privacy Policy | Ask Creations',
    description: 'What data this site collects, why, which services handle it, and how to have it deleted.',
  },
  '/projects/metric': {
    title: 'Metric: Calorie Tracker App Design | Ask Creations',
    description: 'Case study: a weight and calorie tracking app, designed in Figma and built in React Native.',
    image: `${SITE_URL}/share/project-metric.jpg`,
  },
  '/projects/clubhouse': {
    title: 'Clubhouse: Collaboration App Design | Ask Creations',
    description: 'Case study: web and app design for a platform where musicians, filmmakers, designers and artists find collaborators.',
    image: `${SITE_URL}/share/project-clubhouse.jpg`,
  },
  '/projects/mworld': {
    title: 'M-World: AI Platform Product Design | Ask Creations',
    description: 'Case study: product design and visual system for an AI-powered autonomous business platform.',
    image: `${SITE_URL}/share/project-mworld.jpg`,
  },
  '/projects/pawffy': {
    title: 'Pawffy: Pet Care App UI/UX Design | Ask Creations',
    description: 'Case study: mobile UI, UX and branding for a pet care platform with customer and provider apps.',
    image: `${SITE_URL}/share/project-pawffy.jpg`,
  },
}
