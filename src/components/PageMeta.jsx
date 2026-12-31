import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { notFoundMeta, pageMeta, SITE_URL } from '../data/pageMeta'

// Finds a tag in <head> or creates it, then sets its attributes.
function setTag(selector, tag, attributes) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.head.appendChild(document.createElement(tag))
  }
  Object.entries(attributes).forEach(([name, value]) => el.setAttribute(name, value))
}

// Keeps the title, description, canonical and share tags in step with the current route.
export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const known = Object.hasOwn(pageMeta, path)
    const meta = known ? pageMeta[path] : notFoundMeta

    document.title = meta.title
    setTag('meta[name="description"]', 'meta', { name: 'description', content: meta.description })
    setTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: meta.title })
    setTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: meta.description })

    setTag('meta[property="og:type"]', 'meta', { property: 'og:type', content: meta.type ?? 'website' })
    setTag('meta[property="og:image"]', 'meta', { property: 'og:image', content: meta.image ?? `${SITE_URL}/og-image.jpg?v=2` })

    if (known) {
      const url = SITE_URL + path
      document.head.querySelector('meta[name="robots"]')?.remove()
      setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
      setTag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url })
    } else {
      setTag('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' })
      document.head.querySelector('link[rel="canonical"]')?.remove()
      document.head.querySelector('meta[property="og:url"]')?.remove()
    }
  }, [pathname])

  return null
}
