// Blog articles, newest first. Each one has its body in src/content/blog/<slug>.html
// and its images, including share.jpg, in public/blog/<slug>/.
export const posts = [
  {
    slug: 'freelance-app-designer-cost',
    title: 'How much does a freelance app designer cost?',
    metaTitle: 'Freelance App Designer Cost: Real Prices | Ask Creations',
    description: 'See what a freelance app designer costs: a real starting price, pictures of what it buys, and what makes an app design quote go up.',
    summary: 'My own starting price, pictures of what it pays for, and why two quotes for the same app can be so far apart.',
    published: '2026-12-30',
    service: { to: '/services/app-design', text: 'See app design' },
  },
]

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
