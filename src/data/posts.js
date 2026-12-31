// Blog articles, newest first. Each one has its body in src/content/blog/<slug>.html
// and its images, in public/blog/<slug>/:
// cover-800.jpg and cover-1600.jpg are 4:3, share.jpg is 1200 x 630 for link previews.
export const posts = [
  {
    slug: 'app-design-before-development',
    title: 'Is it worth paying for app design before you build?',
    metaTitle: 'App Design Before Development: Worth It? | Ask Creations',
    description: 'Is app design worth paying for before you build? When it helps, when to wait, and what changed after people tried my own first prototype.',
    summary: 'When design first is worth the money, when I would wait, and what people found in the first prototype of my own app.',
    published: '2026-12-31',
    service: { to: '/services/app-design', text: 'See app design' },
  },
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
