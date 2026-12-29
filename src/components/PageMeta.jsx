import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageMeta } from '../data/pageMeta'

// Keeps the tab title and meta description in step with the current route.
export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const meta = pageMeta[path] ?? pageMeta['/']
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])

  return null
}
