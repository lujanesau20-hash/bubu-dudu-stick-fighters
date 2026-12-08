# Resumen para pegar en un chat de IA — Bubu y Dudu: Stick Fighters

Soy Luján y no sé programar: explícame en español simple, con pasos concretos.

**Qué es:** juego 2D de peleas y plataformas en HTML5 Canvas + JavaScript puro (sin frameworks).
Bubu (panda blanco con moño, líder en línea) y Dudu (oso marrón, invitado) pelean contra stickmen
en 5 mundos de 10 niveles, con jefes, tienda, modo infinito, pareja local, versus y **en línea**
(PeerJS/WebRTC, sala con código de 4 números; un Worker de Cloudflare da credenciales TURN).
- Web: https://lujanesau20-hash.github.io/bubu-dudu-stick-fighters/ (GitHub Pages, se actualiza con `git push`)
- Repo: https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters
- **App de Android** con Capacitor 9 (juego incluido dentro de la app, paquete `com.lujan.bubududu`).
  El APK lo construye **GitHub Actions** (`.github/workflows/apk-android.yml`), no la laptop.
- Versión: `VERSION_VISIBLE` en `index.html` (+0,01 en cada cambio; también da el número de la app).

**Archivos clave:**
- `index.html` carga todos los scripts en orden con `?v=VERSION_JUEGO`.
- `config/balance.js` (números del juego), `config/red.js` (en línea), `config/interfaz.js` (tamaños y colores),
  `config/personajes.js` (fuente única de Bubu y Dudu; hojas en `assets/personajes/`, las de celular en `movil/`).
- `js/logica/` simulación, `js/dibujo/` dibujo, `js/ui/` menús, `js/red/` en línea, `js/main.js` arranque.
- `js/app/`: `instalable.js` (service worker), `precarga.js` (barra de carga), `android.js` (botón atrás, audio).
- `sw.js` + `manifest.webmanifest` + `iconos/`: juego instalable y sin internet (caché `bubududu-<versión>`).
- `android/` (proyecto Android; `MainActivity.java`: inmersivo, pantalla encendida, muesca, atrás),
  `capacitor.config.json`, `package.json`, `herramientas/preparar_app.js` (copia lo necesario a `www/`).
- `turn-worker/` Worker de Cloudflare (orígenes permitidos en `wrangler.toml`).
- Documentos: `ESTADO_DEL_JUEGO.md` (todo, por secciones), `CAMBIOS.md` (una línea por versión),
  `COMO_ACTUALIZAR.md` (pasos para Luján), `CLAUDE.md` (reglas).

**Reglas importantes:**
- No cambiar jugabilidad, balance, controles ni sprites salvo que se pida. Solo agregar y mejorar.
- No borrar archivos: lo que no se usa va a `_archivo_viejo/`. No tocar `BUBU ANIMADO/`, `DUDU ANIMADO/`,
  `prueba-personajes.html` ni `enemigos_nuevos/` (no se sube: `git add -A -- . ":!enemigos_nuevos"`).
- Bubu y Dudu se dibujan SIEMPRE desde `config/personajes.js` (nunca los stickers viejos).
- Todo debe funcionar en solitario, pareja local y en línea (el líder simula y sincroniza).
- Antes de cada tarea: etiqueta `respaldo-antes-...`. Al terminar: subir la versión, línea en `CAMBIOS.md`,
  sección nueva en `ESTADO_DEL_JUEGO.md`, commit y push. Rutas relativas (la web vive en una subcarpeta).
- Nunca escribir secretos en el código ni en el chat. La llave de firma está en `Documentos\BubuyDudu_LLAVE_FIRMA\`
  y en los secretos de GitHub (`BUBU_LLAVE_BASE64`, `BUBU_LLAVE_CLAVE`, `BUBU_LLAVE_ALIAS`).

## PENDIENTES (en orden de prioridad)
1. **Probar el APK en celulares reales** (el mío y el de mi novia): instalar, jugar un nivel, botón atrás,
   pantalla sin barras, muesca de la cámara, y una sala en línea app ↔ app y app ↔ web.
2. **Worker TURN para la app:** en Cloudflare, cambiar `ORIGENES_PERMITIDOS` a
   `https://lujanesau20-hash.github.io,https://localhost` (pasos en `turn-worker/README.md`). Sin eso la app
   juega en línea solo con STUN.
3. **Trabas en línea:** revisar tirones con internet malo (panel de depuración: F3 o 5 toques en la esquina).
4. **Reconexión automática:** si se corta el internet más de unos segundos, volver a la sala solo.
5. **Enemigos nuevos con arte:** usar los dibujos de `enemigos_nuevos/` (hoy son stickmen por código).
6. **Sonidos y música:** el juego no tiene audio; ya está el desbloqueo con el primer toque (`audioJuego()` en `js/app/android.js`).
7. **Google Play:** cuenta de desarrollador (25 USD, pago único), prueba cerrada con **12 testers durante 14 días**,
   política de privacidad simple (una página web), capturas de pantalla, ícono 512 (`iconos/icono-512.png`),
   y subir el `.aab` firmado que deja GitHub Actions. Detalle en `ESTADO_DEL_JUEGO.md`, sección 44.
