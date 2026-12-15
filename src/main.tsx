import { StrictMode, startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

// Desempenho (dez 2): o HTML pré-renderizado (scripts/prerender.mjs) pinta primeiro e o React monta no quadro
// seguinte, em transição (o trabalho vai em fatias curtas, menos TBT). Aba em segundo plano não tem quadro: monta já.
const mount = () => startTransition(() => createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
))
if (document.visibilityState === 'hidden') mount()
else requestAnimationFrame(() => setTimeout(mount))
