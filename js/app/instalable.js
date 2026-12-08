/* =====================================================================
   JUEGO INSTALABLE (web): registra el service worker (sw.js) para que el
   juego abra sin internet y Chrome ofrezca "Instalar app".
   - Dentro de la app de Android (Capacitor) NO se registra: ahí los archivos
     ya vienen dentro de la app.
   - Cuando termina de cargar, le pasa al service worker la lista de archivos
     que usó (scripts, estilo, hojas de sprites) para que los guarde.
   ===================================================================== */
const Instalable = {
  esApp() { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); },

  iniciar() {
    if (this.esApp() || !('serviceWorker' in navigator)) return;
    // Solo en https o en la propia computadora (localhost); con doble clic (file://) no se puede
    if (location.protocol !== 'https:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    const v = typeof VERSION_JUEGO !== 'undefined' ? VERSION_JUEGO : '';
    navigator.serviceWorker.register('sw.js?v=' + encodeURIComponent(v)).then((reg) => {
      this.registro = reg;
    }).catch((e) => console.warn('Service worker no registrado:', e));
  },

  // Lista de archivos que cargó la página (los de este sitio y la librería PeerJS)
  archivosUsados() {
    const urls = new Set([location.href.split('#')[0].split('?')[0]]);
    for (const r of performance.getEntriesByType('resource')) {
      if (r.name.startsWith(location.origin) || r.name.includes('cdnjs.cloudflare.com/ajax/libs/peerjs/')) urls.add(r.name);
    }
    return [...urls];
  },

  // Manda la lista al service worker (cuando esté listo)
  guardarUsados() {
    if (this.esApp() || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then((reg) => {
      if (reg.active) reg.active.postMessage({ t: 'guardar', urls: this.archivosUsados() });
    }).catch(() => {});
  },
};

Instalable.iniciar();
// Al terminar de cargar y otra vez más tarde (el fondo de la Jungla se carga a los 4 s)
window.addEventListener('load', () => {
  setTimeout(() => Instalable.guardarUsados(), 1500);
  setTimeout(() => Instalable.guardarUsados(), 9000);
});
