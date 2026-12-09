import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import {
  Hero,
  OurClasses,
  Testimonials,
  HowToStart,
  OurSchedule,
  OurInstructors,
  MoreOfUs,
  FAQ,
  FinalCTA,
  StickyCTABar,
} from '@/components/sections'
import UxModeWrapper from '@/components/UxModeWrapper'
import { useBooking } from '@/booking/booking-provider'
import { BookingProvider, BookPage } from '@/nd'
import type { UxTokens } from '@/components/UxModeWrapper'
import { Button } from '@/components/ui'
// Natal 2026 (variation B, Pinheiros): layer + the letter to Santa. Remove both to restore.
import { NatalLayer } from '@/natal/NatalLayer'
import { NatalLetter } from '@/natal/Letter'

// the page's booking buttons are <button onClick>, not #book: name them for the layer
const NATAL_CTA =
  '[class*="bg-[var(--color-accent)]"].rounded-full, [class*="bg-white text-[var(--color-accent)]"], .sanctum-gallery-btn'

const SANCTUM_TOKENS: UxTokens = {
  maxWidth: '1440px',
  contentWidth: '1280px',
  gutter: '80px (px-20 desktop) / 24px (px-6 mobile)',
  sectionPy: '96px desktop / 64px mobile',
  h1: 'Strait 800 · 56px / 40px mobile',
  h2: 'Inter 700 · 40px / 32px mobile',
  h3: 'Inter 600 · 24px / 20px mobile',
  body: 'Inter 400 · 16px',
  label: 'Inter 600 · 12px uppercase',
  colors: [
    { hex: '#1B3A8F', label: 'accent (blue)' },
    { hex: '#2B4FD4', label: 'accent-hover' },
    { hex: '#0F1117', label: 'text' },
    { hex: '#6B7280', label: 'text-muted' },
    { hex: '#F7F8FA', label: 'bg-subtle' },
    { hex: '#E5E7EB', label: 'border' },
    { hex: '#DC2626', label: 'danger' },
  ],
  extras: [
    { key: 'radius-md', value: '16px' },
    { key: 'radius-lg', value: '24px' },
    { key: 'shadow-md', value: '0 4px 16px rgba(0,0,0,.08)' },
    { key: 'touch-min', value: '44×44px' },
    { key: 'font-display', value: 'Strait (Google Fonts)' },
  ],
}

function LandingPage() {
  const { openModal } = useBooking()

  return (
    <div className="grain">
      <Navbar onBookClick={openModal} />

      <main>
        <Hero onBookClick={openModal} />
        <OurClasses onBookClick={openModal} />
        <Testimonials />
        <HowToStart onBookClick={openModal} />
        <OurSchedule />
        <OurInstructors onBookClick={openModal} />
        <MoreOfUs onBookClick={openModal} />
        <NatalLetter
          variant="b"
          academy="Sanctum Jiu Jitsu Academy"
          city="Miami"
          className="py-24 bg-[var(--color-surface-alt)]"
          innerClassName="mx-auto max-w-[1280px] px-6 md:px-10"
          head={
            <>
              <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                <span className="block h-px w-8 opacity-50 bg-[var(--color-text-muted)]" aria-hidden="true" />
                Letters to Santa
                <span className="block h-px w-8 opacity-50 bg-[var(--color-text-muted)]" aria-hidden="true" />
              </p>
              <h2
                className="text-fluid-section uppercase text-[var(--color-text)] max-w-[18ch]"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
              >
                Dear Santa, this year I want to start jiu-jitsu
              </h2>
              <p className="mt-4 text-fluid-sub max-w-2xl leading-relaxed text-[var(--color-text-secondary)]">
                Some wishes fit in a letter. This one fits on the mats in Miami.
              </p>
            </>
          }
          cta={
            <Button onClick={openModal} size="lg">
              Book Free Class
            </Button>
          }
        />
        <FAQ />
        <FinalCTA onBookClick={openModal} />
      </main>

      <Footer />

      <StickyCTABar onBookClick={openModal} />
      {/* bottomZ 39: the corner scenes sit under the phone booking bar (z-40), never on its button */}
      <NatalLayer
        variant="b"
        header="header.fixed"
        cta={NATAL_CTA}
        dropdowns={['header > [role="dialog"]']}
        bottomZ={39}
      />
    </div>
  )
}

export default function App() {
  const path = window.location.pathname

  // Standalone booking page: the kit's BookPage, no nav. The vercel.json SPA
  // rewrite serves index.html for /book in production.
  if (path === '/book') {
    return <BookPage />
  }

  if (path === '/ux') {
    return (
      <UxModeWrapper tokens={SANCTUM_TOKENS} cleanPath="/" primaryColor="#1B3A8F">
        <BookingProvider>
          <LandingPage />
        </BookingProvider>
      </UxModeWrapper>
    )
  }

  return (
    <BookingProvider>
      <LandingPage />
    </BookingProvider>
  )
}
