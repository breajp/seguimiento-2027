// Pone el tema antes de que se pinte la página, así no parpadea. Lo elige Ajustes: automático, claro u oscuro.
(() => {
  const CLAVE = 'seguimiento-2027-tema';
  const medio = window.matchMedia('(prefers-color-scheme: light)');
  const elegido = () => {
    try {
      const v = localStorage.getItem(CLAVE);
      return v === 'claro' || v === 'oscuro' ? v : 'auto';
    } catch {
      return 'auto';
    }
  };
  const aplicar = () => {
    const e = elegido();
    const claro = e === 'claro' || (e === 'auto' && medio.matches);
    document.documentElement.dataset.tema = claro ? 'claro' : 'oscuro';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', claro ? '#f5f0ea' : '#0e0c0b');
  };
  const elegir = (v) => {
    try {
      if (v === 'auto') localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, v);
    } catch { /* sin lugar: queda el automático */ }
    aplicar();
  };
  aplicar();
  medio.addEventListener('change', aplicar);
  window.tema = { elegido, elegir };
})();
