/* =====================================================================
   AJUSTES PARA LA APP DE ANDROID (Capacitor)
   En la web no cambia nada (salvo el desbloqueo de audio, que es inofensivo).
   - Botón "atrás" del celular: lo recibe la app nativa (MainActivity.java) y
     llama a window.botonAtrasApp():
       · jugando           -> abre la pausa (el invitado en línea la pide al líder)
       · en pausa (local)  -> continúa el juego
       · en un menú        -> el botón "Atrás" de ese menú
       · en el menú principal -> devuelve 'salir' y la app se minimiza (no se cierra de golpe)
   - Audio: se desbloquea con el primer toque (los navegadores no dejan sonar
     nada antes). El juego hoy no tiene sonidos; cuando se agreguen, usar
     audioJuego() para obtener el AudioContext ya desbloqueado.
   - Pantalla horizontal, sin barras del sistema, pantalla siempre encendida y
     la zona de la cámara (muesca) los hace la app nativa (ver android/ y
     COMO_ACTUALIZAR.md).
   ===================================================================== */

// Dentro de la app: usar siempre las hojas de celular (la app solo lleva esas; ver herramientas/preparar_app.js)
if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && typeof PERSONAJES !== 'undefined') {
  PERSONAJES.esCelular = () => true;
}

// Devuelve 'ok' si el juego usó el botón atrás, o 'salir' si la app debe minimizarse
window.botonAtrasApp = function () {
  try {
    if (typeof Juego === 'undefined') return 'salir';
    const enLinea = typeof EnLinea !== 'undefined' && EnLinea.activo;
    if (Juego.estado === 'jugando') { Pausa.pulsar(); return 'ok'; }
    if (Juego.estado === 'pausa') {
      if (!enLinea) Juego.reanudar();
      return 'ok';
    }
    if (Juego.estado === 'carga' || Juego.estado === 'cargando') return 'ok';
    // Un menú con botón "Atrás"
    const pantallas = document.getElementById('pantallas');
    const atras = pantallas && !pantallas.classList.contains('oculto') && pantallas.querySelector('[data-atras]');
    if (atras) { atras.click(); return 'ok'; }
    if (Juego.estado === 'fin') { Juego.irAlMenu(); return 'ok'; }
    // En una sala en línea no se minimiza (la conexión podría cortarse): se usan sus botones
    if (enLinea) return 'ok';
    return 'salir'; // menú principal
  } catch (e) {
    console.warn('botonAtrasApp:', e);
    return 'ok';
  }
};

// ---------- Audio: desbloqueo con el primer toque ----------
let _audioJuego = null;
function audioJuego() {
  if (!_audioJuego) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    _audioJuego = new AC();
  }
  return _audioJuego;
}
function desbloquearAudio() {
  const ctx = audioJuego();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  // Un sonido vacío de 1 muestra: así Android/iOS dejan sonar lo que venga después
  try {
    const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
    s.buffer = b; s.connect(ctx.destination); s.start(0);
  } catch (e) { /* nada */ }
  // Mientras no haya sonidos se vuelve a dormir (no gasta batería ni corta la música de otras apps).
  // Ya quedó desbloqueado: audioJuego().resume() funcionará después sin otro toque.
  setTimeout(() => { if (ctx.state === 'running' && !window.juegoUsaAudio) ctx.suspend().catch(() => {}); }, 300);
  window.removeEventListener('pointerdown', desbloquearAudio, true);
  window.removeEventListener('touchend', desbloquearAudio, true);
  window.removeEventListener('keydown', desbloquearAudio, true);
}
window.addEventListener('pointerdown', desbloquearAudio, true);
window.addEventListener('touchend', desbloquearAudio, true);
window.addEventListener('keydown', desbloquearAudio, true);
