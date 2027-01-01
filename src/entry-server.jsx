import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadAllPages } from './pages'

export { pageFile } from './pages'
export { notFoundMeta, pageMeta, SITE_URL } from './data/pageMeta'

await preloadAllPages()

// Used at build time by scripts/prerender.mjs.
export function render(path) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
