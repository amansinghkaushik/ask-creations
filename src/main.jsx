import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { preloadPage } from './pages'
import gsap from 'gsap'

// People who ask for reduced motion see the finished state at once instead of the animations.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(1000)
}

// Fetch the code for this page first, so the swap below never shows an empty screen.
await preloadPage(window.location.pathname).catch(() => {})

const container = document.getElementById('root')
const root = createRoot(container)

// Swap the pre-rendered HTML for the live app in one step, so it never flashes on screen.
flushSync(() => {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
})
container.removeAttribute('data-prerendered')
