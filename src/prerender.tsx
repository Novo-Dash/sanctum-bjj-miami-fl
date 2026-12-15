// Desempenho (dez 2): o build grava no index.html o topo da página (menu + hero, igual ao LandingPage em App.tsx),
// então o título e o pôster do hero aparecem antes do JavaScript. O resto da página e os cliques chegam quando o React monta.
import { renderToString } from 'react-dom/server'
import { BookingProvider } from '@/nd'
import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections'

const noop = () => {}

export const render = () => renderToString(
  <BookingProvider>
    <div className="grain">
      <Navbar onBookClick={noop} />
      <main>
        <Hero onBookClick={noop} />
      </main>
    </div>
  </BookingProvider>,
)
