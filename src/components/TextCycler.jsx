import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const texts = ['ASK/CR8®', 'Digital Creator & Art Director']

// Swaps between two lines: the old one slides up and fades, the new one slides in from below.
export default function TextCycler() {
  const lineRef = useRef(null)

  useEffect(() => {
    const line = lineRef.current
    let index = 0
    gsap.fromTo(line, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })

    const interval = setInterval(() => {
      gsap.to(line, {
        y: -24,
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          index = (index + 1) % texts.length
          line.textContent = texts[index]
          gsap.fromTo(line, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        },
      })
    }, 5500)

    return () => {
      clearInterval(interval)
      gsap.killTweensOf(line)
      line.textContent = texts[0]
    }
  }, [])

  return (
    <div className="font-inter font-semibold text-[16px] text-[#ffffff] overflow-hidden">
      <div ref={lineRef} className="inline-block">{texts[0]}</div>
    </div>
  )
}
