/* =====================================================================
   PRECARGA CON BARRA DE PROGRESO
   Al abrir el juego, la pantalla "Cargando…" muestra una barra que avanza
   de verdad: cuenta las hojas de sprites de Bubu y Dudu a medida que se
   descargan y se decodifican (Cuadros.cargarImagen ya las decodifica y
   SPRITES.precalentar las sube a la tarjeta gráfica antes del menú).
   - Solo se usa en la primera carga; las pantallas de carga de cada nivel
     siguen igual (barra animada con consejos).
   - No agrega descargas: son las mismas hojas que el juego ya cargaba
     (en celular, las de mitad de tamaño).
   - También quita el aviso "Cargando…" que index.html muestra mientras
     bajan los scripts.
   ===================================================================== */
const Precarga = {
  activo: true,
  total: 0,
  listos: 0,

  iniciar() {
    if (typeof Cuadros === 'undefined' || !Cuadros.cargarImagen) { this.activo = false; return; }
    const original = Cuadros.cargarImagen.bind(Cuadros);
    Cuadros.cargarImagen = (src) => {
      const cuenta = this.activo;
      if (cuenta) { this.total++; this.pintar(); }
      return original(src).then((img) => {
        if (cuenta) { this.listos++; this.pintar(); }
        return img;
      });
    };
    // Terminar: cuando el juego pasa al menú (SPRITES.cargar ya decodificó y precalentó todo)
    if (typeof SPRITES !== 'undefined' && SPRITES.cargar) {
      const cargar = SPRITES.cargar.bind(SPRITES);
      SPRITES.cargar = (alTerminar) => cargar(() => { this.terminar(); alTerminar(); });
    }
  },

  // Fracción: las hojas valen 90%; el último 10% es preparar los destellos (precalentar)
  fraccion() { return this.total ? 0.9 * this.listos / this.total : 0.03; },

  pintar() {
    if (!this.activo) return;
    const barra = document.querySelector('#pantallas .barra-carga');
    if (!barra) return;
    barra.classList.add('con-progreso');
    const relleno = barra.firstElementChild;
    if (relleno) relleno.style.width = Math.round(this.fraccion() * 100) + '%';
    let texto = barra.parentElement.querySelector('.texto-progreso');
    if (!texto) {
      texto = document.createElement('p');
      texto.className = 'texto-progreso';
      barra.insertAdjacentElement('afterend', texto);
    }
    texto.textContent = this.total ? `Preparando a Bubu y Dudu… ${Math.round(this.fraccion() * 100)}%` : 'Preparando…';
  },

  terminar() {
    this.listos = this.total;
    this.pintar();
    const barra = document.querySelector('#pantallas .barra-carga div');
    if (barra) barra.style.width = '100%';
    this.activo = false;
  },
};

// Quitar el aviso inicial de index.html y conectar la barra antes de que arranque el juego
window.addEventListener('load', () => {
  const aviso = document.getElementById('precarga-inicial');
  if (aviso) aviso.remove();
  Precarga.iniciar();
});
// Pintar la barra apenas aparece la pantalla "Cargando…" (Juego.init la crea al cargar)
window.addEventListener('load', () => setTimeout(() => Precarga.pintar(), 0));
