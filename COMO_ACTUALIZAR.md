# Cómo actualizar el juego y la app (guía para Luján)

Guía paso a paso, sin saber programar. Todo se hace desde la laptop, en la carpeta
`Escritorio\stickmen_BubuyDudu`, y desde la página de GitHub.

**Enlaces que vas a usar:**
- Web del juego: https://lujanesau20-hash.github.io/bubu-dudu-stick-fighters/
- Repositorio: https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters
- Construir el APK: https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/actions/workflows/apk-android.yml
- APK de cada versión publicada: https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/releases

**Cómo abrir una terminal en la carpeta:** abre la carpeta `stickmen_BubuyDudu` en el Explorador de
archivos, haz clic en la barra de dirección (arriba), escribe `powershell` y pulsa Enter.

---

## (a) Subir un cambio del juego a la web (GitHub Pages)

Cada vez que cambies algo (o una IA lo cambie por ti):

1. Abre `index.html` con el Bloc de notas y cambia la versión (línea `VERSION_VISIBLE`) y la fecha:
   ```
   var VERSION_VISIBLE = '1.28';
   var VERSION_JUEGO = '2026.12.20-v' + VERSION_VISIBLE;
   ```
   Siempre **un número más alto** que el anterior (1.27 → 1.28). Si no lo cambias, los celulares
   y la app siguen usando la versión vieja.
2. Agrega una línea al final de `CAMBIOS.md` contando qué cambió.
3. En la terminal (en la carpeta del juego), escribe estas 3 órdenes, una por una:
   ```
   git add -A -- . ":!enemigos_nuevos"
   git commit -m "v1.28: lo que cambió"
   git push
   ```
4. Espera 1 o 2 minutos y abre la web. Abajo a la derecha del menú debe decir `v1.28`.
   Si sigue la versión vieja, cierra la pestaña y vuelve a abrirla (el juego se actualiza solo
   y borra la copia vieja).

> Ejemplo real: para la versión 1.27 se escribió `git commit -m "v1.27: GitHub construye el APK"`.

---

## (b) Generar un APK nuevo (en GitHub, sin instalar nada)

Primero haz el paso (a), para que GitHub tenga la versión nueva. Luego **una** de estas dos formas:

**Forma 1 — con botones (la más fácil):**
1. Entra a https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/actions/workflows/apk-android.yml
2. A la derecha, botón gris **"Run workflow"** → en la ventanita deja `main` → botón verde **"Run workflow"**.
3. Espera unos 8–15 minutos. Recarga la página: aparece una fila nueva con un círculo amarillo
   (trabajando). Cuando se ponga **✅ verde**, ya está.
4. Haz clic en esa fila. Baja hasta **"Artifacts"** y haz clic en **`BubuyDudu-v1.28-prueba`**.
   Se descarga un `.zip`. Ábrelo: adentro está **`BubuyDudu-v1.28-prueba.apk`**.

**Forma 2 — con una etiqueta (deja el APK publicado con un enlace fijo):**
```
git tag v1.28
git push origin v1.28
```
Al terminar (✅ verde), el APK aparece en https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/releases
(sección "Assets" de la versión). Ese enlace sirve para descargarlo directo desde el celular, sin zip.

**Si sale ❌ rojo:** haz clic en la fila, luego en el paso con ❌ y copia las últimas líneas rojas.
Pégalas en un chat de IA junto con `RESUMEN_PARA_CHAT.md`. Casi siempre es que GitHub actualizó
algo; volver a darle "Run workflow" otra vez también arregla fallos de internet de GitHub.

---

## (c) Mandar el APK a tu novia por WhatsApp

1. Descomprime el `.zip` del paso (b) (clic derecho → "Extraer todo").
2. En WhatsApp Web o WhatsApp de escritorio: abre el chat → 📎 (clip) → **Documento** →
   elige `BubuyDudu-v1.28-prueba.apk` → Enviar.
   Mándalo como **Documento**, no como foto ni archivo comprimido.
3. Otra opción: mándale el enlace de la página de Releases (Forma 2) y que lo descargue ella.

---

## (d) Instalar el APK en el celular

1. En el celular, abre el `.apk` (desde WhatsApp: tócalo → "Abrir").
2. La primera vez Android dice que no permite instalar apps de este origen. Toca **"Configuración"**
   y activa **"Permitir de esta fuente"** (o "Instalar apps desconocidas") para WhatsApp
   (o para Chrome / Archivos, si lo abriste desde ahí). Vuelve atrás.
3. Toca **"Instalar"**. Si aparece Google Play Protect ("App no reconocida"), toca
   **"Más detalles" → "Instalar de todos modos"**. Es normal: la app no está en Google Play.
4. Abre **"Bubu y Dudu"** (el ícono con los dos osos). Abajo a la derecha del menú dice la versión.
5. **Actualizar:** instala el APK nuevo encima; no se pierden las monedas ni el avance.
   (Excepción: si alguna vez instalas el APK "firmado" y luego el de "prueba" o al revés, Android
   pide desinstalar primero y **ahí sí se borra el avance**. Usa siempre el mismo tipo.)

**Jugar en línea con la app:** igual que en la web (crear sala / unirse con el código). La app y la
web pueden jugar juntas si tienen **la misma versión**.

---

## (e) Volver a una versión anterior si algo falla

**El APK:** vuelve a instalar el APK anterior que tengas guardado. Como tiene un número menor,
Android pide desinstalar primero (se pierde el avance de la app). Por eso **guarda siempre el
último APK que funcionó**. También están todos en la página de Releases.

**La web:** cada versión tiene un commit. En la terminal:
```
git log --oneline -5
```
Verás algo como:
```
a1b2c3d v1.28: lo que cambió
9f8e7d6 v1.27: GitHub construye el APK
```
Para deshacer la última versión (sin borrar la historia):
```
git revert --no-edit a1b2c3d
git push
```
Luego sube `VERSION_VISIBLE` (ej. a 1.29) para que los celulares se actualicen, y haz commit y push.

Copias de seguridad completas: etiquetas `respaldo-antes-...` (ej. `respaldo-antes-app-android`,
antes de convertirlo en app). Para ver el juego como estaba: `git checkout respaldo-antes-app-android`
(y para volver: `git checkout main`). Pide ayuda a una IA antes de usar esto.

---

## Llave de firma (para Google Play) — MUY IMPORTANTE

La llave está en **`Documentos\BubuyDudu_LLAVE_FIRMA\`** (fuera del repositorio, nunca se sube):
- `llave-bubududu.jks` — la llave.
- `CONTRASENA_LLAVE.txt` — su contraseña y su alias.
- `BUBU_LLAVE_BASE64.txt` — la llave convertida a texto, para pegarla en GitHub.

**Si pierdes la llave, nunca podrás actualizar la app en Google Play.** Haz **2 copias** de la
carpeta completa **hoy**:
1. Un **pendrive / USB** (copia y pega la carpeta; guárdalo en casa).
2. Tu **Google Drive** (sube la carpeta a una carpeta privada; no la compartas).
No la mandes por WhatsApp ni por correo a nadie.

**Guardarla en GitHub (una sola vez, para que GitHub firme la app):**
1. Entra a https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/settings/secrets/actions
2. Botón verde **"New repository secret"**. Crea estos 3 (Name exacto, y en Secret pega el valor):
   | Name | Secret (qué pegar) |
   |---|---|
   | `BUBU_LLAVE_BASE64` | todo el texto de `BUBU_LLAVE_BASE64.txt` (ábrelo con Bloc de notas, Ctrl+A, Ctrl+C) |
   | `BUBU_LLAVE_CLAVE` | la contraseña que está en `CONTRASENA_LLAVE.txt` (solo la contraseña) |
   | `BUBU_LLAVE_ALIAS` | `bubududu` |
3. Desde entonces, cada "Run workflow" deja además **`BubuyDudu-v…-firmado-googleplay`** en
   Artifacts, con el APK firmado y el **`.aab`** (el archivo que pide Google Play).

**Si no hubiera Java en la laptop para crear otra llave:** no hace falta; ya está creada. Si algún
día necesitas otra, Google Play también puede crearla por ti ("Firma de apps de Google Play").

---

## Si cambias el ícono o los archivos de la app

- Ícono: `python herramientas/crear_iconos.py` (vuelve a crear los íconos de la web y de Android).
- Probar la copia de la app en la laptop: `npm install` (una vez) y `npm run app`.
- Archivos que entran en la app: los decide `herramientas/preparar_app.js`.
