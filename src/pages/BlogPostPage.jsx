import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../blog.css'
import avatar from '../assets/AvatarImg-120.webp'
import FooterSection from '../components/FooterSection'
import Navbar from '../components/Navbar'
import { TransitionLink, usePageTransition } from '../components/PageTransitionContext'
import { SITE_URL } from '../data/pageMeta'
import { formatDate, posts } from '../data/posts'
import NotFoundPage from './NotFoundPage'

// At build time every article is read at once. In the browser each one is its own small download.
const files = import.meta.env.SSR
  ? import.meta.glob('../content/blog/*.html', { query: '?raw', import: 'default', eager: true })
  : import.meta.glob('../content/blog/*.html', { query: '?raw', import: 'default' })
const fileFor = (slug) => files[`../content/blog/${slug}.html`]

// The pre-rendered page already holds the article, so the first visit needs no extra download.
function firstBody(slug) {
  if (import.meta.env.SSR) return fileFor(slug)
  return document.querySelector(`#root[data-prerendered] [data-article="${slug}"]`)?.innerHTML ?? ''
}

function Article({ post }) {
  const { navigateWithTransition } = usePageTransition()
  const [body, setBody] = useState(() => firstBody(post.slug))
  const url = `${SITE_URL}/blog/${post.slug}`

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    if (body) return
    let active = true
    fileFor(post.slug)().then((html) => active && setBody(html))
    return () => {
      active = false
    }
  }, [body, post.slug])

  // Links inside the article use the same page transition as the rest of the site.
  const handleClick = (event) => {
    const href = event.target.closest('a')?.getAttribute('href')
    if (!href?.startsWith('/') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigateWithTransition(href)
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${url}/share.jpg`,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Aman Kaushik', url: `${SITE_URL}/`, sameAs: 'https://www.linkedin.com/in/amansinghkaushik/' },
    publisher: { '@type': 'Organization', name: 'Ask Creations', url: `${SITE_URL}/` },
  }

  return (
    <main className="min-h-screen w-full bg-white text-black overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <article className="px-5 max-w-[1040px] mx-auto pt-28 sm:pt-36 md:pt-40 pb-20 md:pb-28">
        <TransitionLink to="/blog" className="font-clash font-medium text-base text-neutral-600 hover:text-[#FF3D3D] transition-colors">Blog</TransitionLink>
        <h1 className="font-clash font-medium text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-balance mt-3">{post.title}</h1>
        <p className="font-sans text-sm text-neutral-600 mt-5 mb-9">
          By Aman Kaushik, <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>

        <div className="article font-sans" data-article={post.slug} onClick={handleClick} dangerouslySetInnerHTML={{ __html: body }} />

        <aside className="max-w-[680px] mx-auto mt-16 pt-8 border-t border-neutral-300 flex flex-col sm:flex-row gap-5 font-sans">
          <img src={avatar} alt="Aman Kaushik" width="64" height="64" className="w-16 h-16 rounded-full object-cover shrink-0" />
          <div>
            <p className="font-semibold">Aman Kaushik</p>
            <p className="text-neutral-700 leading-relaxed mt-1">I design apps, websites and brands for clients in India and overseas, and I can build them too.</p>
            <TransitionLink to={post.service.to} className="inline-block underline underline-offset-4 mt-3 hover:text-[#FF3D3D] transition-colors">
              {post.service.text}
            </TransitionLink>
          </div>
        </aside>
      </article>
      <FooterSection />
    </main>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)
  return post ? <Article key={slug} post={post} /> : <NotFoundPage />
}
