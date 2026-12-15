import { useEffect, useRef, type CSSProperties } from 'react'

interface LazyVideoProps {
  src: string
  poster: string
  className?: string
  style?: CSSProperties
  /** dez 2: no celular fica só o pôster (o vídeo do hero pesava no carregamento) */
  desktopOnly?: boolean
}

/**
 * Decorative muted loop that never downloads during page load (Lighthouse,
 * dez/2026: the two videos were 14 MB of the first load). The poster paints
 * first; the file is attached only after `load` and once the video is on screen,
 * and never under reduced motion or Save-Data, where the poster stays.
 */
export function LazyVideo({ src, poster, className, style, desktopOnly }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (desktopOnly && window.matchMedia('(max-width: 767px)').matches) return

    let io: IntersectionObserver | null = null
    const start = () => {
      io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        io?.disconnect()
        video.src = src
        video.play().catch(() => { /* autoplay refused: the poster stays */ })
      })
      io.observe(video)
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      io?.disconnect()
    }
  }, [src, desktopOnly])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      className={className}
      style={style}
    />
  )
}
