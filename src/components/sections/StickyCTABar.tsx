import { useEffect, useState } from 'react'
import { useBooking } from '@/booking/booking-provider'

interface StickyCTABarProps {
  onBookClick: () => void
}

/* Phones only (md:hidden). Shows once the hero CTA has scrolled away, and steps
   aside while the form is open or the final CTA / footer is on screen, so it never
   doubles a button that is already visible. */
export function StickyCTABar({ onBookClick }: StickyCTABarProps) {
  const { isOpen } = useBooking()
  const [pastHero, setPastHero] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    const ends = [document.getElementById('final-cta'), document.querySelector('footer')].filter(
      (el): el is HTMLElement => el !== null,
    )
    const seen = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0)
        else if (e.isIntersecting) seen.add(e.target)
        else seen.delete(e.target)
      }
      setAtEnd(seen.size > 0)
    })
    if (hero) io.observe(hero)
    ends.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  if (!pastHero || atEnd || isOpen) return null

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-sm px-4 pt-3 safe-area-bottom"
      role="complementary"
      aria-label="Quick booking bar"
    >
      <button
        type="button"
        onClick={onBookClick}
        className="flex w-full h-[52px] items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-xs font-bold uppercase tracking-wide text-white shadow-[0_4px_20px_rgba(var(--accent-rgb),0.35)] hover:bg-[var(--color-accent-hover)] active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 mb-3"
      >
        Book Free Class
        <ArrowRight />
      </button>
    </div>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 3.75L14.25 9 9 14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
