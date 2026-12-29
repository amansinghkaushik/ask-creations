import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import gsap from 'gsap'
import { MotionConfig } from 'framer-motion'

// People who ask for reduced motion see the finished state at once instead of the animations.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(1000)
}

const container = document.getElementById('root')
const root = createRoot(container)

// Swap the pre-rendered HTML for the live app in one step, so it never flashes on screen.
flushSync(() => {
  root.render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MotionConfig>
    </StrictMode>,
  )
})
container.removeAttribute('data-prerendered')
