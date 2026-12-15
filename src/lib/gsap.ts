// Desempenho (dez 2): o GSAP sai do carregamento. Só baixa depois do load, no ocioso (no máximo 3 s),
// muito antes de alguém rolar até as seções que usam.
let gsapReady: Promise<typeof import('gsap')> | undefined

export function loadGsap() {
  return (gsapReady ??= new Promise<void>((resolve) => {
    const go = () => ('requestIdleCallback' in window ? requestIdleCallback(() => resolve(), { timeout: 3000 }) : setTimeout(resolve, 1))
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
  }).then(() => import('gsap')))
}
