/* =====================================================================
   PREPARAR LOS ARCHIVOS DE LA APP DE ANDROID
   Copia a la carpeta www/ SOLO lo necesario para jugar (la app lleva los
   archivos adentro: no carga la web por internet).
   Uso:  node herramientas/preparar_app.js      (o: npm run preparar)
   Después: npx cap sync android  (lo hace solo "npm run app" y GitHub Actions)

   NO se copian: prueba-personajes.html, _archivo_viejo/, enemigos_nuevos/,
   documentos .md, node_modules/, android/, herramientas/, turn-worker/,
   las hojas ORIGINALES (BUBU ANIMADO/, DUDU ANIMADO/), sw.js (la app no lo usa)
   ni las hojas grandes de PC (la app usa las de celular, assets/personajes/movil/).
   De js/prueba/ solo van los 3 archivos que el juego SÍ carga (index.html):
   animaciones.js, cuadros_datos.js y cuadros.js (definen las hojas de sprites).
   ===================================================================== */
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const SALIDA = path.join(RAIZ, 'www');

// Carpetas y archivos que se copian (rutas desde la raíz del proyecto)
const COPIAR = [
  'index.html',
  'manifest.webmanifest',
  'css',
  'config',
  'iconos',
  'js',
  'assets/personajes/movil',
  'assets/ropa',
];

// Lo que se salta aunque esté dentro de una carpeta copiada
const PRUEBA_NECESARIOS = ['animaciones.js', 'cuadros_datos.js', 'cuadros.js'];
function seSalta(rel) {
  const r = rel.split(path.sep).join('/');
  if (r.endsWith('.md')) return true;
  if (r.startsWith('js/prueba/') && !PRUEBA_NECESARIOS.includes(r.slice('js/prueba/'.length))) return true;
  return false;
}

function copiar(rel) {
  const origen = path.join(RAIZ, rel);
  if (!fs.existsSync(origen)) return 0;
  if (seSalta(rel)) return 0;
  const st = fs.statSync(origen);
  if (st.isDirectory()) {
    let n = 0;
    for (const hijo of fs.readdirSync(origen)) n += copiar(path.join(rel, hijo));
    return n;
  }
  const destino = path.join(SALIDA, rel);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.copyFileSync(origen, destino);
  return 1;
}

fs.rmSync(SALIDA, { recursive: true, force: true });
fs.mkdirSync(SALIDA, { recursive: true });
let total = 0;
for (const rel of COPIAR) total += copiar(rel);

// Comprobación: todo lo que index.html carga debe estar en www/
const html = fs.readFileSync(path.join(SALIDA, 'index.html'), 'utf8');
const faltan = [...html.matchAll(/'((?:js|config)\/[^']+\.js)'/g)].map((m) => m[1]).filter((f) => !fs.existsSync(path.join(SALIDA, f)));
const version = (html.match(/VERSION_VISIBLE = '([^']+)'/) || [])[1];
let bytes = 0;
(function medir(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const s = fs.statSync(p); if (s.isDirectory()) medir(p); else bytes += s.size; } })(SALIDA);
console.log(`www/ lista: ${total} archivos, ${(bytes / 1048576).toFixed(1)} MB, versión v${version}`);
if (faltan.length) { console.error('FALTAN archivos que index.html necesita:', faltan); process.exit(1); }
