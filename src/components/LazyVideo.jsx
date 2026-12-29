import { useEffect, useRef, useState } from 'react'

// Silent looping background video that downloads only when the visitor scrolls near it.
export default function LazyVideo({ src, className }) {
  const ref = useRef(null)
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsNear(true)
        observer.disconnect()
      },
      { rootMargin: '800px 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <video ref={ref} src={isNear ? src : undefined} autoPlay loop muted playsInline className={className} />
  )
}
