import { useCallback, useEffect, useRef, useState } from 'react'
type ModalTag = 'kids' | 'adults' | 'both' | null

interface OurClassesProps {
  onBookClick: (tag: ModalTag) => void
}

const PROGRAMS = [
  {
    id: 'adult-beginners',
    title: 'Adult\nBeginners',
    tag: 'adults' as ModalTag,
    bg: 'linear-gradient(160deg, #141414 0%, #0a0a0a 100%)',
    accent: '#1B3A8F',
    image: '/imagem/foto 4.webp',
  },
  {
    id: 'kids-bjj',
    title: 'Kids',
    tag: 'kids' as ModalTag,
    bg: 'linear-gradient(160deg, #0F1A2E 0%, #0a0a0a 100%)',
    accent: '#1B3A8F',
    image: '/imagem/foto 3.webp',
  },
  {
    id: 'self-defense',
    title: 'Self\nDefense',
    tag: 'both' as ModalTag,
    bg: 'linear-gradient(160deg, #0F0F0F 0%, #080808 100%)',
    accent: '#1B3A8F',
    image: '/imagem/foto 6.webp',
  },
  {
    id: 'adult-advanced',
    title: 'Adult\nAdvanced',
    tag: 'adults' as ModalTag,
    bg: 'linear-gradient(160deg, #0D1E45 0%, #0a0a0a 100%)',
    accent: '#2B4FD4',
    image: '/imagem/foto 5.webp',
  },
]

const GAP = 20 // px

export function OurClasses({ onBookClick }: OurClassesProps) {
  const handleBook = useCallback(
    (tag: ModalTag) => () => onBookClick(tag),
    [onBookClick]
  )

  const [page, setPage] = useState(0)
  const [vpWidth, setVpWidth] = useState(0)
  const viewportRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ dragging: false, startX: 0, scrollLeft: 0, moved: false })

  const isMobile = vpWidth > 0 && vpWidth < 768
  const cardsPerPage = isMobile ? 1 : 2
  const totalPages = Math.ceil(PROGRAMS.length / cardsPerPage)
  const cardWidth = isMobile ? vpWidth : (vpWidth - GAP) / 2

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    setVpWidth(el.offsetWidth)
    const ro = new ResizeObserver(([entry]) => {
      setVpWidth(entry.contentRect.width)
      setPage(0)
      el.scrollLeft = 0
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // sync dots with native scroll position
  useEffect(() => {
    const el = viewportRef.current
    if (!el || cardWidth <= 0) return
    const handleScroll = () => {
      const pageSize = cardWidth + GAP
      const p = Math.round(el.scrollLeft / pageSize)
      setPage(Math.min(p, totalPages - 1))
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [cardWidth, totalPages])

  const goTo = useCallback((p: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, p))
    setPage(clamped)
    viewportRef.current?.scrollTo({
      left: clamped * (cardWidth + GAP),
      behavior: 'smooth',
    })
  }, [totalPages, cardWidth])

  return (
    <section id="our-classes" aria-labelledby="classes-heading" className="py-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">

        {/* Header + arrows */}
        <div className="flex items-end justify-between mb-10">
          <h2
            id="classes-heading"
            className="uppercase text-[var(--color-text)]"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Our Classes
          </h2>

          <div className="hidden md:flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] transition-all duration-200 hover:bg-[var(--color-text)] hover:text-white hover:border-[var(--color-text)] disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages - 1}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] transition-all duration-200 hover:bg-[var(--color-text)] hover:text-white hover:border-[var(--color-text)] disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        {/* Native-scroll viewport on desktop. Phones get a plain vertical list
            (Clarity, dez/2026): the max-md overrides beat the inline sizes. */}
        <div
          ref={viewportRef}
          className="max-md:overflow-visible! overflow-x-auto [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing select-none"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          } as React.CSSProperties}
          onMouseDown={(e) => {
            const el = viewportRef.current!
            dragRef.current = { dragging: true, startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft, moved: false }
            el.style.scrollSnapType = 'none'
          }}
          onMouseMove={(e) => {
            const d = dragRef.current
            if (!d.dragging) return
            const el = viewportRef.current!
            const x = e.pageX - el.offsetLeft
            const walk = (x - d.startX) * 1.2
            if (Math.abs(walk) > 4) d.moved = true
            el.scrollLeft = d.scrollLeft - walk
          }}
          onMouseUp={() => {
            const el = viewportRef.current!
            dragRef.current.dragging = false
            el.style.scrollSnapType = 'x mandatory'
          }}
          onMouseLeave={() => {
            if (!dragRef.current.dragging) return
            const el = viewportRef.current!
            dragRef.current.dragging = false
            el.style.scrollSnapType = 'x mandatory'
          }}
        >

          <div
            className="flex max-md:flex-col"
            style={{ gap: GAP }}
          >
            {PROGRAMS.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={(e) => { if (dragRef.current.moved) { e.preventDefault(); dragRef.current.moved = false; return } handleBook(prog.tag)() }}
                className="group/card relative shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-2xl text-left max-md:w-full! max-md:h-auto! max-md:aspect-[4/3]!"
                style={{
                  width: cardWidth > 0 ? cardWidth : `calc(50% - ${GAP / 2}px)`,
                  height: isMobile && cardWidth > 0 ? cardWidth * 1.25 - 1 : undefined,
                  aspectRatio: isMobile ? undefined : '4/5',
                  scrollSnapAlign: 'start',
                } as React.CSSProperties}
                aria-label={`Book ${prog.title.replace('\n', ' ')} class`}
              >
                {/* Background */}
                <div className="absolute inset-0" style={{ background: prog.bg }} aria-hidden="true" />

                {/* Photo */}
                {prog.image && (
                  <img
                    src={prog.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                )}

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 opacity-90 transition-opacity duration-500 group-hover/card:opacity-100"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)' }}
                  aria-hidden="true"
                />

                {/* Accent glow */}
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-20"
                  style={{ background: `radial-gradient(ellipse 80% 50% at 50% 100%, ${prog.accent}, transparent)` }}
                  aria-hidden="true"
                />

                {/* Content */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end gap-5 p-8 md:p-10">
                  <h3
                    className="uppercase text-white leading-none"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                      letterSpacing: '-0.5px',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {prog.title}
                  </h3>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55 border-b border-white/25 pb-1 transition-colors duration-300 group-hover/card:border-[var(--color-accent)] group-hover/card:text-white/90">
                      Start Journey
                    </span>
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full -rotate-45 transition-transform duration-300 group-hover/card:rotate-0"
                      style={{ background: 'var(--color-accent)' }}
                      aria-hidden="true"
                    >
                      <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="mt-6 hidden md:flex justify-center gap-2" aria-hidden="true">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === page ? 24 : 8,
                background: i === page ? 'var(--color-text)' : 'var(--color-border)',
              }}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
