// Scroll suave con Lenis. Con movimiento reducido no se inicializa y los
// anclajes funcionan de forma nativa.
import Lenis from 'lenis';

let lenis: Lenis | null = null;
const reducido = matchMedia('(prefers-reduced-motion: reduce)');

const aplicar = () => {
  if (reducido.matches) {
    lenis?.destroy();
    lenis = null;
  } else {
    lenis ??= new Lenis({ lerp: 0.07, smoothWheel: true, autoRaf: true });
  }
};
aplicar();
reducido.addEventListener('change', aplicar);

document.addEventListener('click', (e) => {
  if (!lenis || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const enlace = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const destino = enlace && document.getElementById(enlace.hash.slice(1));
  if (!enlace || !destino) return;
  e.preventDefault();
  if (location.hash !== enlace.hash) history.pushState(null, '', enlace.hash);
  // El foco acompaña al scroll, como en un anclaje nativo.
  if (!destino.hasAttribute('tabindex')) destino.tabIndex = -1;
  destino.focus({ preventScroll: true });
  // Descuenta solo el alto del header (scroll-padding-top en global.css).
  lenis.scrollTo(destino);
});

// Mientras hay una ventana abierta, la página de atrás no se mueve.
export const frenarScroll = () => lenis?.stop();
export const soltarScroll = () => lenis?.start();
