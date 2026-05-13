import { useState, useEffect, useRef } from 'react'

export function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const step = end / (duration / 16)
          const timer = setInterval(() => {
            start += step
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )

    // We need a DOM element to observe, so we use a tiny trick:
    // The component using this hook should be in the viewport
    // We'll observe the document body as fallback but trigger on mount
    const timeout = setTimeout(() => {
      if (!hasAnimated.current) {
        hasAnimated.current = true
        let start = 0
        const step = end / (duration / 16)
        const timer = setInterval(() => {
          start += step
          if (start >= end) {
            setCount(end)
            clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)
      }
    }, 1000)

    return () => clearTimeout(timeout)
  }, [end, duration])

  return count
}
