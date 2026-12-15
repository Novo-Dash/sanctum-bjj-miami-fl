import { Button } from '@/components/ui'
import { LazyVideo } from '@/components/ui/LazyVideo'
import { cn } from '@/lib/utils'

interface HeroProps {
  onBookClick: () => void
  className?: string
}

/* No entrance animation: the h1 is the LCP and paints visible on the first frame
   (it waited ~8 s for GSAP before, Lighthouse dez/2026). */
export function Hero({ onBookClick, className }: HeroProps) {
  return (
    <section
      id="main-content"
      aria-label="Hero: Start your BJJ journey"
      className={cn(
        'relative min-h-screen flex items-center overflow-hidden bg-[var(--color-bg)] pt-[68px]',
        className
      )}
    >
      {/* Background image */}
      {/* Same photo as foto 1.webp, resized to 1600 px (902 KB to 62 KB). */}
      <img
        src="/imagem/hero-1600.webp"
        alt=""
        aria-hidden="true"
        width={1600}
        height={678}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark overlay for text readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.62)' }}
        aria-hidden="true"
      />

      {/* Subtle accent gradient */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 70% 50%, var(--color-accent), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-12">

          {/* Text — 7 cols */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <h1
              className="text-fluid-hero uppercase text-white"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            >
              Start Jiu-Jitsu with<br />
              a World Champion at<br />
              Sanctum, Miami
            </h1>

            <p
              className="text-fluid-body text-white/75 max-w-xl"
              style={{ fontSize: 'clamp(0.875rem, 0.3vw + 0.8rem, 1rem)', fontFamily: 'var(--font-body)' }}
            >
              Sanctum's Head Coach won the Jiu-Jitsu World Championship in 2025, but that's not his greatest title. He says helping his students improve on and off the mats in a beginner-friendly gym is even better.
            </p>

            <div id="hero-cta" className="flex flex-wrap gap-3">
              <Button onClick={onBookClick} size="lg">
                Book my first free trial class
                <ArrowRight />
              </Button>
            </div>
          </div>

          {/* Video — 5 cols */}
          <div className="md:col-span-5">
            <div className="relative w-full overflow-hidden rounded-[var(--radius-lg)]" style={{ aspectRatio: '4/5' }}>
              <LazyVideo
                src="/video/hero-540.mp4"
                poster="/imagem/hero-poster.webp"
                desktopOnly
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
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
