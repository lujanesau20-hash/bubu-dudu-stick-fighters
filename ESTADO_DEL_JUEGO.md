# Estado del juego: Bubu & Dudu — Stick Fighters

Documento para entender el proyecto sin haberlo visto antes. Describe cómo está el juego **hoy** (última tarea: documentos y APK de prueba — sección 45; antes: versión firmada para Google Play — 44, el APK se construye en GitHub — 43, app de Android con Capacitor — 42, app instalable y sin internet — 41, básico con 12 de daño — 40, pruebas de los controles nuevos — 39, combos nuevos — 38, controles estilo Mobile Legends — 37; enemigos, espada rápida, menú nuevo y modo infinito — 31 a 36). **Versión actual: `v1.29`** (`VERSION_VISIBLE` en `index.html`; versión técnica `2026.12.08-v1.29`). **App de Android:** secciones 41 a 45, `COMO_ACTUALIZAR.md` y `RESUMEN_PARA_CHAT.md`. Historial corto en `CAMBIOS.md`.

- **Jugar en línea (web pública):** https://lujanesau20-hash.github.io/bubu-dudu-stick-fighters/
- **Repositorio:** https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters
- **Copias de seguridad (etiquetas de git):** `respaldo-antes-tramos`, `respaldo-antes-pausa`, `respaldo-antes-red-ui`, `respaldo-antes-turn`, `respaldo-antes-rendimiento`, `respaldo-antes-reloj-red`, `respaldo-antes-personajes-version`, `respaldo-antes-versus-enlinea`, `respaldo-antes-mejoras-tienda`, `respaldo-antes-cataclismo-radio`, `respaldo-antes-sin-retroceso-combos`, `respaldo-antes-h3-sin-retroceso`, `respaldo-antes-recuperar-animacion`, `respaldo-antes-esferas-mana`, `respaldo-antes-danio-tramo`, `respaldo-antes-diez-niveles`, `respaldo-antes-vida-mundos`, `respaldo-antes-robo-10`, `respaldo-antes-enemigos-rapidos`, `respaldo-antes-espada-rapida`, `respaldo-antes-menu-nuevo`, `respaldo-antes-modo-infinito`, `respaldo-antes-animacion-enemigos`, `respaldo-antes-controles-ml`, `respaldo-antes-combos-nuevos`, `respaldo-antes-basico-12`, `respaldo-antes-app-android`

---

## 1. Qué es el juego y sus modos

Juego 2D de acción y plataformas para el navegador (HTML5 Canvas + JavaScript puro, sin instalaciones). Funciona en PC (teclado) y en celular (controles táctiles, en horizontal).

Los protagonistas son **Bubu** (oso panda **blanco**, con moño negro) y **Dudu** (oso **marrón**, sin moño). Pelean contra enemigos stickman (figuras de palitos) a lo largo de mundos con oleadas y jefes.

| Modo | Qué es |
|---|---|
| **Niveles en solitario** | Un jugador elige a Bubu o a Dudu y juega los niveles. |
| **Niveles en pareja** | Dos jugadores en el mismo teclado/pantalla, una cámara que sigue a los dos. Se puede revivir al compañero. |
| **Versus** | Bubu contra Dudu en una arena, al mejor de 3 rondas. En PC: local (mismo teclado) o en línea. En celular: solo en línea (sección 19). |
| *(celular)* | En celular no aparece "Niveles en pareja" (local); sí "Jugar en línea" (sección 16). |
| **Jugar en línea** | Dos personas en dispositivos distintos juegan "Niveles en pareja" o "Versus" (lo elige el líder en la sala) con un código de sala de 4 números. |
| **Tienda** | Ropa para los personajes, comprada con monedas. |
| **Cómo jugar** | Pantalla con pestañas: Controles, Habilidades, Combos, Consejos. |

### Mundos y niveles
| Mundo | Niveles | Enemigo típico | Jefe |
|---|---|---|---|
| 1. Isla Flotante | **10 niveles** (por tramos) | stickman normal, espadachín, arquero; desde el nivel 4 ninja; desde el 5 mago | **El Gigante** (solo en el nivel 10) |
| 2. Cielo con Nubes | **10 niveles** (v1.10) | más arqueros | Arquero Maestro (nivel 10) |
| 3. Espacio | **10 niveles** (v1.10) | más magos | Mago Cósmico (nivel 10) |
| 4. Calle de la Ciudad | **10 niveles** (v1.10) | más ninjas | Ninja Sombra (nivel 10) |
| 5. Jungla Encantada | **10 niveles** (v1.10, nuevo) | todos, con colores propios | Rey de la Jungla (nivel 10) |

Los niveles se desbloquean **en orden**: para jugar el nivel 2 hay que pasar el 1; el Mundo 2 se abre al terminar el nivel 10 de la Isla, y así sucesivamente. En **todos** los mundos aparecen también arqueros/magos y aves voladoras (ver sección 3).

---

## 2. Estructura de carpetas y archivos

```
index.html                  Página del juego. Define VERSION_JUEGO y carga todos los scripts EN ORDEN con ?v=VERSION_JUEGO.
prueba-personajes.html      Página aparte para revisar las hojas de sprites (visor de animaciones).
robots.txt                  Pide a los buscadores no indexar (ver límites).
.nojekyll                   Necesario para GitHub Pages.
README.md                   Resumen corto del proyecto.
ESTADO_DEL_JUEGO.md         Este documento.
CLAUDE.md                   Reglas de trabajo del proyecto (para quien programe).
_archivo_viejo/             Archivos que ya no se usan (no se cargan). Motivo de cada uno en _archivo_viejo/LEEME.md.

config/
  personajes.js             ★ FUENTE ÚNICA de Bubu y Dudu: qué hojas usa cada pantalla, versión para celular,
                            retratos y errores de carga (se muestran en el panel de depuración).
  interfaz.js               Tamaños, opacidades y colores de la interfaz (indicadores H1–H4, botón Pausa,
                            aviso de pausa) y del dibujo del ave. Solo cambia cómo se VE el juego.
  balance.js                ★ TODOS los números de equilibrio (vida, maná, daño, enfriamientos, corazones,
                            oleadas, niveles, refuerzos, aves...). Se aplica encima de js/config.js.
  red.js                    Configuración del juego en línea (prefijo de sala, STUN/TURN, ritmos, tiempos).

js/
  config.js                 Configuración base: física, controles (teclas), personajes, habilidades,
                            combos, enemigos, jefes, revivir, versus, tienda. balance.js sobrescribe parte.
  utilidades.js             Matemáticas, colisiones, aleatorio con semilla.
  main.js                   Arranque y bucle del juego (lógica a 60 pasos fijos/s), estados (menú,
                            carga, jugando, pausa, fin), iniciar/reiniciar/siguiente nivel.

  entrada/
    input.js                Teclado → "EstadoControl" por jugador (la lógica nunca lee el teclado).
    tactil.js               Joystick, botón de salto, H1–H4 y deslizar entre botones (combos).

  logica/                   SIMULACIÓN (no dibuja nada). La ejecuta solo el anfitrión en línea.
    mundo.js                El "mundo": física, daño, oleadas/tramos, corazones, refuerzos, revivir,
                            versus, victoria/derrota, cupos de enemigos a distancia y aves.
    jugador.js              Bubu/Dudu: movimiento, doble salto, agacharse, daño, caído, revivir.
    habilidades.js          H1 cuchilla, H2 tajo, H3 dash, H4 onda de choque.
    combos.js               Detección de combinaciones y los 3 combos.
    ataques.js              Golpe (zona de daño, con daño de área por distancia) y Proyectil.
    enemigos.js             Clase Enemigo, IA del stickman normal (también usada por el espadachín).
    enemigos_nuevos.js      IA de arquero, mago, ninja y AVE; ayudas para disparar (DISPAROS).
    jefes.js                Clase Jefe y el Gigante.
    jefes_nuevos.js         Arquero Maestro, Mago Cósmico, Ninja Sombra.
    escenarios.js           Datos de los mundos 2–4, del escenario base de la isla y de la arena versus.
    niveles_isla.js         Genera los 10 niveles de la Isla a partir de config/balance.js y define el
                            orden de juego (ORDEN_NIVELES) y el avance (PROGRESO: desbloqueos).

  dibujo/                   DIBUJO (solo lee el estado del mundo).
    render.js               Orden de dibujo, proyectiles, corazones.
    camara.js               Cámara única con zoom (sigue a los dos jugadores).
    fondos.js               Fondo con parallax de la Isla (y ayudas para otros fondos).
    fondos_nuevos.js        Fondos de Cielo, Espacio y Ciudad.
    personajes.js           Dibujo de Bubu/Dudu (local y remoto) con las hojas; retrato del HUD y la tienda.
    stickman.js             Enemigos y jefes con palitos, accesorios por tipo, y el AVE.
    ropa.js                 Prendas de la tienda dibujadas por código (preparadas para imágenes).
    efectos.js              Partículas, números de daño, anillos, explosiones, carteles.

  ui/
    hud.js                  Barras de vida/maná, íconos de habilidades y combos, monedas, tramo, jefe, ping.
    menus.js                Menú principal, selección de personaje, victoria, game over, Cómo jugar,
                            pantallas de carga con consejos.
    selector_niveles.js     Lista de mundos y niveles con candados (igual en solo, pareja y en línea).
    pausa.js                Botón "Pausa" y menús de pausa (local, líder, invitado), getNombreJugador().
    depuracion.js           Panel de depuración oculto (F3 o 5 toques en la esquina superior izquierda).
    menu_enlinea.js         Pantallas en línea: crear sala, unirse (teclado numérico), conectado, avisos.
    tienda.js               Tienda de ropa y GUARDADO en localStorage (monedas, compras, avance).

  red/
    enlinea.js              Sesión en línea con PeerJS: salas, mensajes, ping, pausa en línea,
                            desconexión y reentrada.
    sincronizacion.js       Instantáneas del estado (anfitrión), formato compacto y su lectura, e
                            interpolación/predicción (invitado).

  prueba/                   Hojas de sprites: configuración de animaciones y detección de cuadros
    animaciones.js          Qué hoja es cada animación, fps, escala de cada hoja.
    cuadros.js              Detecta los cuadros de cada hoja por los huecos transparentes.
    cuadros_datos.js        Cuadros ya detectados (para abrir el juego con doble clic).
    personaje.js, visor.js, prueba.js   Solo para prueba-personajes.html.

assets/personajes/
  bubu/, dudu/              Hojas de sprites animadas (una fila de cuadros por animación).
  movil/bubu/, movil/dudu/  Las mismas hojas a mitad de tamaño, solo para celulares (herramientas/hojas_movil.py).
BUBU ANIMADO/, DUDU ANIMADO/  Hojas ORIGINALES entregadas (no se tocan; se copiaron a assets/).

turn-worker/                Worker de Cloudflare que entrega credenciales TURN al juego (se despliega aparte).
  src/index.js              El Worker: solo GET desde la web del juego, límite de peticiones, sin secretos.
  wrangler.toml             Nombre del Worker y origen permitido. Los secretos van en el panel de Cloudflare.
  .gitignore, README.md     Archivos locales con secretos que nunca se suben; cómo desplegar.

herramientas/               Simulaciones para la consola del navegador (no forman parte del juego).
  hojas_movil.py            Crea las hojas a mitad de tamaño para celular (python herramientas/hojas_movil.py).
  simular_jefe.js           Pelea contra un jefe con un jugador automático.
  simular_niveles.js        Oleada de 7, nivel completo, tabla de niveles, jefe con refuerzos.
  simular_red.js            Simula ping/variación para medir la suavidad del invitado en línea.
  medir_rendimiento.js      15 enemigos + Cataclismo + Torbellino: cuenta operaciones de dibujo,
                            textos, sombras, partículas y objetos nuevos del peor cuadro.
```

**Separación importante:** la lógica (`js/logica/`) no dibuja ni lee el teclado. Recibe controles y emite "eventos" que el dibujo convierte en efectos. Gracias a eso funciona el modo en línea.

---

## 3. Cómo funciona cada sistema

### Controles
| | Un jugador | Jugador 1 (pareja) | Jugador 2 (pareja) |
|---|---|---|---|
| Mover | A/D o ←/→ | A/D | ←/→ |
| Saltar (2 veces = doble salto) | W, Espacio o ↑ | W o Espacio | ↑ |
| Agacharse (con salto: bajar de plataforma) | S o ↓ | S | ↓ |
| Habilidades H1–H4 | 1 2 3 4 o J K L I | 1 2 3 4 | 7 8 9 0 o numérico 1–4 |
| Revivir (mantener) | — | E | Shift der. / Enter / Num 0 |
| Pausa | Esc, P o botón "Pausa" | igual | igual |

**Celular:** joystick **fijo** abajo a la izquierda (abajo = agacharse; ver sección 18), botón ▲ de salto a la derecha, H1–H4 en arco alrededor del salto, botón ♥ para revivir que aparece junto al compañero caído, botón "Pausa" arriba a la derecha. Pide pantalla horizontal. Las teclas se cambian en `js/config.js → controles`.

### Habilidades y maná
- Cada jugador tiene **100 de vida** y **100 de maná** (barra azul). El maná sube solo y con cada golpe acertado.
- Si no alcanza el maná, la habilidad no sale, el ícono se ve apagado y aparece "Sin maná".
- **Un ataque no interrumpe a otro:** tras H1/H2/H4 hay un pequeño "bloqueo" en que no sale otro ataque (los combos sí pueden salir).
- **H1 Daga:** saltito + cuchilla lanzada. **H2 Espada:** tajo en arco al frente. **H3 Flash:** dash que atraviesa enemigos (invulnerable). **H4 Onda de choque:** golpe al suelo de área (si estás en el aire, primero caes en picada).
- **Daño de área (H4, Torbellino, Cataclismo):** 100% al enemigo más cercano al centro; los demás reciben menos según la distancia (medida al borde del enemigo), hasta un mínimo de 40% en el borde.
- **Golpes y enemigos:** ningún golpe deja al enemigo "tieso". H1 y H2 no lo empujan. H4 y el Cataclismo le dan un **empujón corto** (≈1.5 pasos) y el enemigo sigue atacando enseguida. **H3, Corte volador y Torbellino no lo empujan ni frenan** (v1.04 y v1.05, secciones 22 y 23). Igual para jefes, aves y refuerzos. El retroceso que **recibe el jugador** no cambió.

### Combinaciones (solo 3, entre habilidades vecinas)
| Combo | Teclas | Qué hace |
|---|---|---|
| Corte volador | H1+H2 | Onda de corte enorme que atraviesa enemigos |
| Torbellino relámpago | H2+H3 | Dash con espada giratoria, daño de área en varios golpes |
| Cataclismo | H3+H4 | Salta al aire y cae con una explosión de área |

- **PC:** pulsar las dos teclas casi a la vez, o una y la otra en menos de 250 ms.
- **Celular:** tocar un botón y, sin soltar, deslizar el dedo al vecino.
- La primera habilidad sale al instante; si llega la segunda a tiempo se convierte en combo y se devuelve el maná de la primera.

### Enemigos
| Enemigo | Comportamiento |
|---|---|
| Stickman normal (rojo) | Persigue y da puñetazos (avisa con "!") |
| Espadachín (naranja, casco) | Como el normal pero con espada: más alcance |
| Arquero (verde, capucha) | Guarda distancia y dispara flechas en arco |
| Mago (morado, sombrero) | Orbes que **persiguen** al jugador; se teletransporta si te acercas |
| Ninja (gris azulado, cinta roja) | Muy rápido, esquiva saltando, lanza shurikens |
| Ave de fuego (naranja con cresta, cola y patitas rojas, vuela) | Ave **estilo stickman**: cuerpo de palitos, cabeza redonda con ojitos y pico, alas de líneas gruesas que baten (4 cuadros). Vuela a media altura y lanza una **bola de fuego en línea recta** hacia donde estabas (no te sigue). Al prepararse sube las alas, echa la cabeza atrás y el pico brilla; al lanzar abre el pico y baja las alas |

- **Enemigos a distancia (arqueros y magos):** en cada tramo hay un mínimo y un máximo según el nivel; nunca más de 5 vivos a la vez. Vale para todos los mundos.
- **Aves:** al menos 1 por nivel desde el nivel 1 de cada mundo; sube hasta 5 en los niveles altos. Cuentan dentro del límite de vivos.

### Jefes
| Jefe | Ataques |
|---|---|
| **El Gigante** (Isla, nivel 10) | Puñetazo, pisotón con ondas por el suelo (hay que saltarlas) y, en furia (<50% vida), embestida |
| **Arquero Maestro** (Cielo) | Ráfagas de flechas, lluvia de flechas sobre zonas marcadas en rojo, salta hacia atrás |
| **Mago Cósmico** (Espacio) | Orbes que persiguen, meteoritos sobre zonas naranja, teletransporte, anillo de orbes en furia |
| **Ninja Sombra** (Ciudad) | Cortes veloces que atraviesan, abanico de shurikens, desaparece y sale por detrás |

- Todos entran cayendo del cielo con su nombre en pantalla y tienen barra de vida propia.
- **Refuerzos:** durante cualquier pelea de jefe cae 1 enemigo cada 15 s (normal, espadachín, ninja, arquero o mago), máximo 2 vivos. Los de cuerpo a cuerpo caen cerca de los jugadores; los de distancia, lejos pero en pantalla.

### Oleadas y tramos
- Un **nivel** es una serie de **tramos**; un **tramo** es una serie de **oleadas**.
- Al entrar en un tramo, la zona se cierra (barreras rojas). Las oleadas salen una tras otra: la siguiente aparece cuando se limpió la anterior.
- Nunca hay más de 12 enemigos vivos a la vez (el resto de la oleada entra a medida que mueren).
- Al limpiar la última oleada del tramo aparece **"¡ADELANTE!"**, cada jugador recupera **40% de vida** y se avanza al siguiente tramo.
- En pantalla: indicador **"Nivel X · Tramo X/Y"**. Al final: pantalla "¡NIVEL SUPERADO!" con monedas y botón **"Siguiente nivel"**.
- Los mundos 2–4 usan el formato antiguo (3 zonas con grupos de enemigos y luego el jefe), con las reglas de cupos y aves aplicadas encima.

### Corazones
- Cada 18 s de juego (el contador se detiene en pausa y se reinicia en cada nivel) cae del cielo un corazón que cura el **30%** de la vida máxima.
- **Solitario:** 1 corazón. **Pareja (local o en línea):** 2 a la vez, separados, uno cerca de cada jugador.
- Dura 12 s; parpadea los últimos 3 y desaparece. No lo recoge quien tiene la vida llena.
- El corazón está dibujado por código (`dibujarCorazon` en `js/dibujo/render.js`), listo para cambiarlo por una imagen.

### Revivir (pareja)
Si un jugador cae, queda en el suelo 15 s con una cuenta regresiva. El compañero, a su lado, mantiene la tecla de revivir 4 s (círculo de progreso; si lo golpean se interrumpe). Revive con 30% de vida. Máximo 2 revivires por nivel. Si los dos caen: game over.

### Tienda y monedas
- Cada enemigo suelta **1 moneda** que cae al suelo o a la plataforma y se queda quieta: hay que ir a tocarla. Desaparece a los 10 s. El jefe suelta sus monedas con imán, como antes. Cada nivel da además un bono (ver sección 14).
- Tienda: 7 conjuntos de ropa (calle → oro) y 4 piezas de cabeza (gorra, casco, sombrero, corona), combinables. Se ven en la vista previa de la tienda y en los retratos (ver límites).
- Tienda, pestaña **Mejoras** (desde v1.02): mejoras de daño por personaje; se abre al completar el nivel 5 (sección 20).

### Guardado
Todo se guarda en el navegador (`localStorage`, clave `bubududu_guardado_v1`): monedas, ropa comprada y equipada, niveles superados (avance de mundos) y si ya se vio "Cómo jugar". No se sincroniza entre dispositivos.

### Multijugador en línea
- **Crear sala:** genera un código de 4 números (prefijo `bubududu-` en el servidor). Botones "Copiar código" y "Compartir enlace" (`?sala=1234`, que entra directo).
- **Unirse:** teclado numérico en pantalla. Mensajes si la sala no existe, está llena o falla la conexión. Solo 2 personas por sala.
- **Quien crea la sala es el LÍDER (Bubu)**; quien se une es el **INVITADO (Dudu)**. El líder elige el nivel.
- **Conexión:** WebRTC directo con **PeerJS 1.5.4** (cdnjs), servidor público gratuito de PeerJS para emparejar y servidores STUN públicos.
- **Sincronización:** el líder ejecuta toda la simulación. El invitado envía solo sus controles (30/s y, además, apenas cambia una tecla) y recibe el estado (snapshots) **20 veces por segundo, a ritmo estable**. Dibuja a los demás con interpolación suave y unos 100 ms de retraso, y mueve a su propio personaje al instante (predicción) con corrección suave hacia lo que dice el líder.
- **Dos canales:** los snapshots van por un **canal rápido** (sin orden y sin reenvíos: si uno se pierde, se usa el siguiente). Todo lo importante va por el **canal fiable**: controles, efectos visuales, pausa, fin de nivel, muerte, reentrada. El canal rápido es un canal WebRTC "negociado" (mismo id en los dos lados) sobre la misma conexión de PeerJS.
- **Formato compacto:** los snapshots son listas de números redondeados (px enteros). Los datos fijos (tipo de enemigo, vida máxima, color y radio de proyectiles) solo se mandan las primeras 10 veces que aparece algo y cada 20 snapshots. El invitado los recuerda y rearma el estado con la misma forma que antes.
- **Líder lento:** si el líder baja de 40 FPS durante 2 s (por ejemplo un celular), envía 15 snapshots por segundo en vez de 20.
- **Ping** visible abajo a la izquierda.
- **Servidor TURN (Cloudflare):** al crear o unirse a una sala, el juego pide credenciales TURN de 6 horas al Worker (`RED_CONFIG.turnWorker.url`) y las agrega a los STUN. WebRTC intenta primero la conexión directa y usa el relevo TURN solo si la directa falla (por ejemplo, entre ciudades o con datos móviles). Si el Worker no responde en 4 s o no tiene secretos, se juega solo con STUN como antes, sin bloquear la sala.
- **Canales:** snapshots y controles por el **canal rápido** (sin orden ni reenvíos; los controles llevan contadores de pulsaciones, así que un mensaje perdido no hace perder un salto o un ataque). El ping va por **su propio canal** pequeño. Pausa, fin de nivel, efectos, reentrada y salida van por el **canal fiable**.
- **Cola:** si hay más de 4000 bytes esperando en el canal rápido (16000 en el fiable), el snapshot se descarta y sale el siguiente, más nuevo. Así nunca se juntan segundos de retraso.
- **Panel de depuración** (oculto): **F3** en la laptop o **5 toques seguidos en la esquina superior izquierda** en el celular. Muestra: rol (líder/invitado), ping (y por qué canal), ida y vuelta real de la red (WebRTC), snapshots por segundo, tamaño promedio de cada snapshot (en rojo si pasa de 1500 bytes), FPS, **tipo de conexión** (directa en la red local / directa por el router / **TURN (relevo)**), canal rápido, **estado del TURN** (listo / no disponible, en rojo), cola del canal rápido y del fiable, ritmo de envío y snapshots descartados por segundo (líder).
- **Si el invitado se va:** el líder **sigue jugando**; aviso "Dudu salió. Puede volver con el código". El invitado puede volver a entrar a mitad de partida con el mismo código: reaparece en un costado de la pantalla, cayendo, con la vida que tenía.
- **Caídas (sección 17):** el invitado reintenta solo volver a la sala (4 intentos) y ve avisos "Esperando datos…" / "Reconectando…" / "No se pudo conectar" con Reintentar y Salir.
- **Si el líder se va:** el invitado ve "La sala se cerró" y vuelve al menú.
- **En celular:** pide horizontal y evita que se apague la pantalla (requiere HTTPS).

### Pausa
- **Botón "Pausa"** arriba a la derecha (dedo o mouse) y tecla **Esc**. Mide 78×44 px en celular (área táctil mínima de 44 px) y 74×34 px en laptop. En pareja, la barra del jugador 2 se corre a la izquierda para que el botón no tape su retrato.
- **Solitario y pareja local:** congela todo. Menú: **Continuar**, **Reiniciar nivel**, **Salir al menú** (+ enlace pequeño "Cómo jugar").
- **En línea, LÍDER:** pausa directamente a los dos. Menú: **Reanudar**, **Reiniciar nivel**, **Finalizar juego** (manda a los dos al menú principal).
- **En línea, INVITADO:** su botón solo **pide** pausa. Al líder le aparece arriba "**[nombre] quiere pausar**" en un recuadro pequeño de **color sólido amarillo-naranja** con texto oscuro, botón **Aceptar** verde e **Ignorar** gris, y una barra fina que se vacía mostrando el tiempo restante; si no responde, desaparece a los 5 s y no se pausa. En pausa, el invitado ve **Reanudar**, **Salirse del juego** y "Esperando al líder para reiniciar o finalizar".
- **Reanudar en línea:** cada uno toca Reanudar y aparece un ✓ junto a su nombre; con los dos ✓ el juego sigue. Si el invitado no está, el líder reanuda solo.
- El nombre del aviso sale de `getNombreJugador(jugador)` (`js/ui/pausa.js`), que hoy devuelve "Bubu" o "Dudu".

---

## 4. Números de balance y dónde están

Todo lo de esta sección está en **`config/balance.js`** salvo que se indique otro archivo. Cambiar un número y recargar la página es suficiente.

### Jugador — `BALANCE.jugador`
| Valor | Número |
|---|---|
| Vida máxima / maná máximo | 100 / 100 |
| Maná al empezar | 50 |
| Maná por segundo / por golpe acertado | 5 / 2 |
| Curación al limpiar un tramo (`curaPorTramo`) | 40% |

### Habilidades — `BALANCE.habilidades`
| | Maná | Enfriamiento | Daño | Otros |
|---|---|---|---|---|
| H1 Daga (cuchilla lanzada) | 2 | 0 s | **16** (antes 4) | bloqueo 0.30 s |
| H2 Espada (de cerca) | 4 | 0 s | **22** (antes 10) | bloqueo 0.35 s |
| H3 Flash | 10 | **3 s** | **35** (antes 30) | — |
| H4 Onda de choque | 20 | **7 s** | **70** (área; antes 80) | radio 250 px, bloqueo 0.35 s |

### Combos — `BALANCE.combos`
| | Maná | Enfriamiento | Daño | Radio |
|---|---|---|---|---|
| Corte volador | 12 | 3 s | **40** (antes 28) | — |
| Torbellino relámpago | 25 | **10 s** | **84** total en 6 golpes (área; antes 70) | 135 px |
| Cataclismo | 45 | **20 s** | **100** (área; antes 160) | **380 px** (v1.03; antes 260, al principio 520), 60% en el borde |

Otros de combos en `js/config.js → combos`: ventana PC 250 ms, ventana táctil 900 ms, enfriamiento común entre combos 1 s.

### Empujón y área
- `BALANCE.empujon`: 1.5 pasos × 40 px = **60 px**, a 700 px/s.
- `BALANCE.areaDanio`: mínimo **40%** en el borde, curva 1 (lineal), 100% al más cercano. El Cataclismo tiene su propio mínimo: **60%** (`minimoArea` en `BALANCE.combos`).

### Vida de enemigos y jefes — `BALANCE.enemigos`
- Fórmula: **vida = 70 × 1.15^(nivel − 1)** (compuesta).
- Por nivel: 1: 70 · 2: 81 · 3: 93 · 4: 106 · 5: 122 · 6: 141 · 7: 162 · 8: 186 · 9: 214 · 10: 246. Mundos 2–4 usan los niveles 11, 12, 13 (283, 326, 375) — `BALANCE.mundos[].nivelVida`.
- Jefes: **10 × enemigo de su nivel**. Excepción: **Gigante = 1700 fijo** (`BALANCE.isla.niveles[9].vidaJefe`). Jefes de los mundos 2–4: 2830, 3260, 3750.
- Pareja: 1.5× cantidad de enemigos, 1.6× vida del jefe.

### Daño de enemigos — `BALANCE.danioEnemigos`
| Enemigo | Daño |
|---|---|
| normal / espadachín / arquero / ninja / mago / ave | 4 / 5 / 3 / 4 / 4 / 4 |
| Gigante (puño / pisotón / embestida) | 9 / 8 / 11 |
| Arquero Maestro (flecha / lluvia) | 7 / 9 |
| Mago Cósmico (orbe / meteoro) | 6 / 11 |
| Ninja Sombra (corte / shuriken) | 9 / 4 |

### Isla Flotante — `BALANCE.isla`
| Nivel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Tramos | 7 | 8 | 9 | 10 | 11 | 11 | 11 | 12 | 12 | 10 + Gigante |
| Duración estimada | ~3–4 min | ~4–5 | ~6 | ~6–7 | ~8–10 | ~9 | ~10 | ~11 | ~12 | ~13 |

- Oleadas por tramo: base **[3, 4, 7]** × m, con m = 1 + 0.12 × (tramo − 1) + 0.06 × (nivel − 1), redondeado. Máximo 15 por oleada; **12 vivos** a la vez.
- Tipos desde el nivel (`tiposDesde`): normal 1, espadachín 1, arquero 1, ninja 4, mago 5. Frecuencias (`pesos`): normal 3, espadachín 2, arquero 1.5, ninja 1.5, mago 1.
- Largo del mapa por tramo: 1000 px.

### Enemigos a distancia y aves — `BALANCE.distancia`, `BALANCE.aves`
| Nivel dentro del mundo | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A distancia por tramo (mín–máx) | 1–3 | 1–3 | 1–3 | 1–3 | 2–4 | 2–4 | 2–4 | 2–5 | 3–5 | 3–5 |
| Aves en el nivel | 1 | 1 | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |

Máximo 5 a distancia vivos a la vez. Aves: vuelan a 180 px del suelo; bola de fuego a 420 px/s, recta.

### Corazones y refuerzos
- `BALANCE.corazones`: cada **18 s**, curan **30%**, duran 12 s (parpadeo 3 s), 1 en solitario / 2 en pareja, separados al menos 300 px.
- `BALANCE.refuerzos`: cada **15 s**, máximo **2** vivos; cerca 120–320 px, lejos 420–620 px.

### En línea
- `BALANCE.reentrada`: aparece a 420 px del líder, cae desde 480 px, 2.5 s invulnerable, 30% de vida si salió estando caído.
- `config/red.js`: prefijo `bubududu-`, 4 dígitos, controles 30/s (`controlesPorSegundo`) más un envío inmediato al cambiar una tecla, snapshots **20/s** (`estadosPorSegundo`, antes 25), colchón de interpolación **100 ms** (`retrasoInterpolacion`, antes 110), aviso de TURN a los 15 s, 6 s sin mensajes = desconectado, lista vacía `turn` para agregar un servidor TURN.
- `RED_CONFIG.liderLento`: si el líder va a menos de **40 FPS** durante **2 s**, baja a **15** snapshots/s.
- `RED_CONFIG.canalRapido`: `activo: true`, `id: 50` (id del canal negociado; poner `activo: false` vuelve a mandar todo por el canal fiable).
- `RED_CONFIG.compacto`: `activo: true` (false = formato anterior), datos fijos en los primeros **10** snapshots de cada cosa nueva y cada **20** snapshots, `avisoBytes: 1500` (el panel marca en rojo si se pasa).
- `RED_CONFIG.depuracion`: tecla `F3`, **5** toques en **2 s** dentro de los **70 px** de la esquina superior izquierda.

### Interfaz — `config/interfaz.js` (`CONFIG.interfaz`)
| Valor | Número |
|---|---|
| Indicadores H1–H4 y combos: escala en celular / laptop | **2.0** (el doble; antes 1.35) / **1.1** (+10%) |
| Indicadores: opacidad | **0.75** (sin desenfoque) |
| Indicadores: contorno oscuro del ícono | 1.5 px (las letras ya tienen contorno oscuro fino) |
| Botón Pausa en celular (alto × ancho, letra) | **44 × 78 px**, 16 px |
| Botón Pausa en laptop (alto × ancho, letra) | **34 × 74 px**, 15 px |
| Botón Pausa: margen / opacidad | 6 px / 0.85 |
| Correr la barra del jugador 2 (`apartarHudJugador2`) | sí |
| Aviso de pausa: duración / fondo / opacidad | **5 s** / `#ffb52e` / **0.96** |
| Aviso: texto / Aceptar / Ignorar / barra de tiempo | `#1a1a2e` / `#40c057` / `#adb5bd` / 3 px |
| Ave: escala del dibujo / aleteos por segundo / cuadros | **1.2** / 3 / 4 |
| Ave: color de detalles / pico / imagen | `#e03131` / `#ffc078` / `null` (ruta para reemplazarla por una imagen) |

### Otros (en `js/config.js`)
- Revivir: 15 s caído, 4 s para revivir, distancia 115 px, vuelve con 30%, máximo 2 por nivel.
- Versus: gana quien llega a 2 rondas; daño ×0.8; invulnerabilidad tras golpe 0.35 s.
- Monedas: bono de 60 por nivel superado.
- Tienda (precios): ropa 40, 90, 160, 260, 400, 600, 900; cabeza 30, 80, 140, 500.
- Jugador: velocidad 340, salto 860, doble salto 760, invulnerable 0.6 s tras golpe, separación máxima en pareja 820 px.

---

## 5. Decisiones tomadas y reglas que no deben cambiar

**Identidad y sprites**
- **Bubu = panda blanco (con moño). Dudu = oso marrón (sin moño).** En línea, el líder es Bubu y el invitado es Dudu.
- Los sprites son las hojas originales: no se redibujan, no se recolorean ni se deforman. Una sola escala por personaje (Dudu un 6% más grande); para mirar a la izquierda se voltea la imagen. Los originales de `BUBU ANIMADO/` y `DUDU ANIMADO/` no se tocan.

**Forma de trabajar en el proyecto**
- Todos los números van en `config/balance.js` (los de red en `config/red.js` y los de la interfaz en `config/interfaz.js`).
- Al terminar cada tarea se actualiza este documento y se hace un commit con un mensaje claro.
- No renombrar, reorganizar ni borrar archivos existentes; solo agregar y mejorar.
- Hacer una copia de seguridad (commit o etiqueta de git) antes de cada tarea grande.
- Si un pedido choca con lo ya construido, explicarlo y preguntar antes de cambiarlo.
- Todo debe funcionar en solitario, pareja local y pareja en línea.
- La lógica no dibuja ni lee el teclado (necesario para el modo en línea).

**En línea**
- El líder (anfitrión) decide y simula todo; el invitado solo envía controles.
- Solo el líder pausa directamente, reinicia o finaliza; el invitado pide pausa y puede salirse.
- Si el invitado se va, el líder sigue jugando sin parar.
- Salas de 2 personas, código de 4 números, sin lista pública de salas, página con `noindex`.
- El nombre en los avisos sale siempre de `getNombreJugador()`.

**Juego y balance (elegidos por la dueña del proyecto)**
- Vida base 70 × 1.15 por nivel (se mantuvo aunque la oleada de 7 se limpie más rápido que el objetivo inicial de 20–25 s).
- Jefe final (Gigante) con 1700 de vida fija.
- Corazones: 30% cada 18 s; 1 en solitario, 2 en pareja.
- Mundo 1 con 10 niveles; los mundos se desbloquean en orden.
- Golpes sin aturdir; empujón corto solo con H3, H4 y combos.
- Enfriamientos: H3 3 s, H4 7 s, Torbellino 10 s, Cataclismo 20 s; Corte volador 3 s.
- Radio del Cataclismo 260 px (la mitad del anterior); el efecto visual mide lo mismo.
- Los orbes de los magos **siguen persiguiendo**; la bola de fuego del ave va **recta**.
- El retroceso que recibe el jugador no se toca.
- "Cómo jugar" y las tablas toman sus números del balance (siempre coinciden).

---

## 6. Pendientes e ideas futuras

- **Reajustar la dificultad** tras los últimos cambios (sin aturdir, enfriamientos más largos, arqueros y aves desde el nivel 1). Simulación más reciente en solitario: nivel 1 gana 5/6, nivel 3 4/6, nivel 5 2/6, niveles 8 y 10 0/6; en pareja el nivel 3 3/3 y el 8 1/3. Pendiente de que la dueña lo pruebe.
- Revisar la vida de los jefes de los mundos 2–4 (2830–3750 con la regla de 10×): no se volvieron a simular con las reglas nuevas y probablemente son demasiado duros.
- Más niveles para los mundos 2, 3 y 4 (hoy tienen 1 cada uno).
- **Versus en línea:** la sincronización ya envía rondas y ganador; falta activarlo (`RED_CONFIG.modos`) y agregar el botón.
- Nombre de usuario en lugar del personaje (cambiar solo `getNombreJugador`).
- Mostrar la ropa de la tienda sobre los sprites animados (hace falta ubicarla cuadro por cuadro).
- Hojas que faltan: salto simple de Bubu (hoy por código) y un segundo cuadro de dash de Bubu que no esté cortado.
- Cambiar el corazón y las prendas dibujadas por imágenes (ya preparado).
- Servidor TURN: ya está el Worker; falta que la dueña agregue los dos secretos en Cloudflare (ver sección 9).
- **Probar la red nueva en los dos dispositivos reales** con el panel de depuración (F3 / 5 toques) y anotar aquí: ping, ida y vuelta de la red, snapshots/s recibidos, tamaño, FPS y tipo de conexión del celular.
- Si aun así el celular se traba siendo invitado: usar la laptop como líder (es quien simula todo) y revisar los FPS del celular en el panel.
- Opcional: diferencias completas entre snapshots (solo lo que cambió) si algún nivel supera los 1500 bytes; hoy no hace falta (máximo medido 1407).
- Sonido y música (el juego no tiene audio).
- Guardar el avance en la nube para usarlo en varios dispositivos.

---

## 7. Errores y límites conocidos

**Dificultad**
- Con el balance actual, los niveles altos de la Isla son muy difíciles en solitario (ver sección 6).
- La simulación usa un "jugador promedio" automático más torpe que una persona: no esquiva todo ni prioriza bien. Sus números son orientativos.

**Visual**
- La ropa comprada no se ve sobre los sprites animados en el juego (sí en la tienda y en los retratos).
- Los retratos (selección, sala en línea, HUD y tienda) son el primer cuadro de reposo de la hoja; la ropa de la tienda se ubica sobre ese cuadro con las mismas anclas de antes.
- Para que el botón "Pausa" no tape el retrato del jugador 2, en pareja su barra queda un poco más a la izquierda (se puede desactivar con `apartarHudJugador2: false`).
- El ave se dibuja un 20% más grande que su zona de golpe (que no cambió): las puntas de las alas no reciben golpes.
- El botón de pausa táctil antiguo ("II", abajo al centro) está oculto, no borrado.
- La primera carga descarga unos 16 MB de hojas de sprites (lenta con datos móviles; luego queda en caché).

**En línea**
- Depende del servidor público y gratuito de PeerJS: puede fallar o estar lento sin aviso.
- Sin los secretos del Worker (o si el Worker no responde), no hay TURN y algunas redes móviles o de empresa no logran conectar (se avisa a los 15 s).
- El límite de peticiones del Worker (30 por minuto por IP) es aproximado: se cuenta en cada instancia del Worker.
- El Worker solo acepta la web publicada (`https://lujanesau20-hash.github.io`): al probar en `localhost` el TURN aparece como "no disponible" y se usa solo STUN (es lo esperado).
- El líder debe mantener el juego en primer plano: si cambia de pestaña o bloquea el celular, el navegador frena el juego para los dos.
- Con el canal rápido, un snapshot perdido no se reenvía: el invitado interpola con el siguiente (a 20/s, un hueco de 50 ms no se nota). Si el navegador no permite el canal rápido, todo vuelve al canal fiable automáticamente.
- El invitado ve a los demás con ~0.1 s de retraso; los golpes y el daño los decide el líder, así que al invitado le llegan con un poco de demora. Durante dash, combos o al recibir golpes no hay predicción.
- Mantener la pantalla encendida y copiar al portapapeles solo funcionan con HTTPS.
- Las monedas y el avance se guardan en cada dispositivo por separado.
- Si un jugador sale y la partida ya terminó, ambos vuelven a la sala para elegir nivel.

**Otros**
- `robots.txt` no tiene efecto en GitHub Pages (solo se lee en la raíz del dominio); lo que protege es la etiqueta `noindex`.
- El escenario `isla` original (un solo nivel) sigue definido en `escenarios.js` porque sirve de base a los 10 niveles; no aparece en los menús.
- Avance guardado antes de los 10 niveles (ids `isla`, `cielo`...) no se convierte al sistema nuevo.
- Archivos sin uso movidos a `_archivo_viejo/` (ver sección 12). Quedan sin mover, por dudosos: `assets/personajes/originales/` (fotos de los stickers) y el botón de pausa táctil viejo "II" (oculto por CSS).
- El Torbellino reparte 70 de daño en 6 golpes; por redondeo hace 72.
- La web publicada no se actualiza sola: hay que subir los cambios con `git push` (GitHub tarda 1–2 minutos en publicar).

---

## Cómo probar o ejecutar

- **Rápido:** doble clic en `index.html` (funciona sin servidor gracias a `js/prueba/cuadros_datos.js`).
- **Con servidor local** (necesario para el modo en línea entre pestañas y para las simulaciones): en la carpeta del proyecto, `python -m http.server 8123` y abrir `http://localhost:8123`.
- **Simulaciones:** en la consola del navegador, cargar el archivo de `herramientas/` (instrucciones al inicio de cada uno) y llamar, por ejemplo, `tablaNiveles(3)`, `simularOleada7(20)` o `simularJefeNivel('isla-10', 10)`.

---

## 8. Últimos cambios (interfaz, ave y red en línea)

**Qué cambió**
1. **Indicadores H1–H4 y combos** (debajo de las barras): +35% en celular, +10% en laptop, 75% de opacidad (sin desenfoque) y contorno oscuro fino. Los enfriamientos, costos y combos se muestran igual.
2. **Botón "Pausa"** más grande: 78×44 px en celular, 74×34 px en laptop.
3. **Aviso "[nombre] quiere pausar"**: color sólido amarillo-naranja, texto oscuro, Aceptar verde, Ignorar gris y una barra fina con los 5 s restantes.
4. **Ave enemiga** rediseñada como stickman: 4 cuadros de aleteo y posturas de preparar y de lanzar. No cambió su comportamiento, vida, cantidad ni altura de vuelo. Se puede reemplazar por una imagen con `CONFIG.interfaz.ave.imagen`.
5. **Red en línea**: panel de depuración, snapshots compactos a 20/s estables, canal rápido sin reenvíos, efectos por el canal fiable, controles enviados al instante al cambiar una tecla, 100 ms de interpolación y frecuencia más baja si el líder va lento.

**Causa del trabado (medida)**
- Cada snapshot pesaba **~3.2 KB de media y hasta ~4.9 KB** en peleas con 12 enemigos (antes: objetos JSON con nombres largos y decimales). No cabía en un paquete de WiFi (~1.2 KB), así que cada uno viajaba partido en 3–4 paquetes.
- Iban por un canal **fiable y ordenado**: si se perdía un solo paquete, todos los siguientes esperaban su reenvío. En el WiFi del celular (que agrupa paquetes para ahorrar batería) eso produce tirones y sube el ping que muestra el juego (que viaja por la misma cola).
- El líder enviaba con un contador que se reiniciaba en cada cuadro: salían ~20 por segundo en vez de 25 y con intervalos irregulares, peor aún si el líder iba lento.
- PeerJS 1.5.4 con `reliable: false` solo quita el orden, pero **sigue reenviando**; por eso se usa un canal WebRTC propio con `maxRetransmits: 0`.

**Antes → después (medido en el navegador, nivel con 12 enemigos)**
| | Antes | Después |
|---|---|---|
| Tamaño del snapshot (promedio / máximo) | 3155 / 4331 bytes (hasta 4881) | **987 / 1407 bytes** |
| Snapshots por segundo | 25 configurados, ~20 irregulares | **20 estables** (15 si el líder va lento) |
| Canal de los snapshots | fiable y ordenado | **rápido, sin orden ni reenvíos** |
| Controles del invitado | cada 33 ms | cada 33 ms **y al instante al cambiar una tecla** |
| Retraso de interpolación | 110 ms | **100 ms** |

En una prueba con dos pestañas en la misma computadora: 20 snapshots/s de ~890 bytes, canal rápido abierto, conexión directa por UDP, ping 1 ms. **Falta medirlo en el celular y la laptop reales** (ver sección 6).

**Cómo probar**
- *Indicadores y botón:* en la laptop, jugar cualquier nivel; en el celular, jugar con controles táctiles (los íconos deben verse más grandes y algo transparentes; el botón "Pausa" debe ser fácil de tocar).
- *Aviso de pausa:* en línea, el invitado toca "Pausa"; al líder le sale el aviso amarillo con la barra que se vacía en 5 s.
- *Ave:* jugar el nivel 1 de la Isla (siempre hay al menos 1 ave).
- *Red:* crear sala en un dispositivo y unirse desde el otro. En los dos, abrir el panel (F3 o 5 toques en la esquina superior izquierda). Mirar: **Conexión** (en el mismo WiFi debería decir "directa"; si dice TURN no es normal porque no hay servidor TURN configurado), **Ida y vuelta red** (en el mismo WiFi debería ser < 20 ms), **Snapshots/s recibidos** (≈ 20), **Tamaño promedio** (< 1500), **Canal rápido: sí** y **FPS** del celular.
- Para comparar con el sistema anterior: en `config/red.js` poner `canalRapido.activo: false` y `compacto.activo: false`.

---

## 9. Servidor TURN de Cloudflare y cola de mensajes

**Problema:** en pareja en línea el panel mostraba de 3000 a 6600 ms. Los jugadores estarán en ciudades y redes distintas (La Paz y Tarija), donde la conexión directa a veces falla.

**Causas encontradas**
- El ping viajaba por el canal fiable, en la misma cola que los efectos y los controles. Los controles del celular salían hasta 60 veces por segundo, porque el joystick es analógico y cada pequeño cambio contaba.
- La cola del canal rápido podía juntar hasta 64 KB antes de descartar nada. Con una subida móvil lenta, eso son varios segundos de snapshots esperando. Por el canal fiable (si el rápido no abría) no había ningún límite.
- No había servidor TURN: entre redes con NAT estricto (datos móviles) la conexión directa puede fallar o quedar mal.

**Cambios**
- **Worker `turn-worker/`** (Cloudflare): `GET` → pide a `https://rtc.live.cloudflare.com/v1/turn/keys/{TURN_KEY_ID}/credentials/generate-ice-servers` credenciales de 6 h (`ttl: 21600`) y devuelve solo el arreglo `iceServers` (quita los del puerto 53, que los navegadores bloquean). Solo acepta el origen `https://lujanesau20-hash.github.io`, solo GET (`preview_urls = false`), 30 peticiones por minuto por IP, y reutiliza las credenciales 30 minutos.
- **Dirección del Worker:** **https://bubududu-turn.lujanesau20.workers.dev** (en `config/red.js` → `turnWorker.url`).
- **Secretos requeridos** (nunca en el código ni en el repositorio): `TURN_KEY_ID` y `TURN_KEY_API_TOKEN`. Se agregan en Cloudflare → **Workers & Pages** → `bubududu-turn` → **Settings** → **Variables and Secrets** → **Add** → tipo **Secret**. Los dos salen de Cloudflare → **Realtime** → **TURN Server** → la llave creada (Key ID y API Token).
- **Juego:** pide las credenciales al crear o unirse a una sala (espera máx. 4 s, se reutilizan 60 min) y las suma a los STUN. Si fallan, sigue solo con STUN y lo muestra en el panel.
- **Ping** por un canal propio (id 51), sin orden ni reenvíos.
- **Controles** del invitado por el canal rápido con contadores de pulsaciones; el joystick solo cuenta cambios de 10%.
- **Cola:** se descartan snapshots si hay más de 4000 bytes esperando (rápido) o 16000 (fiable).
- Ya estaban de la tarea anterior (se verificó, no se repitió): snapshots a 20/s en formato compacto, efectos importantes por el canal fiable, interpolación de 100 ms y predicción del propio personaje.

**Nuevos valores de `config/red.js`**
- `turnWorker: { url, esperaMs: 4000, reusarMinutos: 60 }`
- `canalRapido: { activo: true, id: 50, idPing: 51 }`
- `cola: { maxRapidoBytes: 4000, maxFiableBytes: 16000 }`

**Cómo desplegar el Worker de nuevo**
```
cd turn-worker
npx wrangler login
npx wrangler deploy
```

**Cómo probar entre dos dispositivos en redes distintas**
1. Agregar los dos secretos en Cloudflare (ver arriba).
2. Abrir la web publicada en los dos dispositivos: uno con WiFi y otro con **datos móviles** (WiFi apagado).
3. Crear la sala en uno y unirse desde el otro.
4. Abrir el panel en los dos (F3 o 5 toques en la esquina superior izquierda) y mirar:
   - **TURN:** debe decir "listo (Cloudflare)". Si dice "no disponible: Faltan los secretos…", faltan los secretos.
   - **Conexión:** "directa (…)" si se pudo conectar directo, o **"TURN (relevo)"** si pasa por Cloudflare. Las dos sirven.
   - **Ping:** debería quedar por debajo de ~150 ms entre La Paz y Tarija (antes 3000–6600 ms).
   - **Snapshots/s** ≈ 20, **Cola rápida** cerca de 0 y **Snapshots descartados/s** en 0 (si sube, la red de subida del líder es lenta).
5. Para forzar la prueba del relevo: probar con un celular con datos móviles y la otra persona en otra ciudad; si la directa falla, el panel debe decir "TURN (relevo)" y el juego sigue fluido.

---

## 10. Rendimiento con muchos enemigos y habilidades grandes

**Problema:** tirones con muchos enemigos al usar Cataclismo o Torbellino, aunque la red medía bien (ping 14 ms, cola vacía).

**Qué se midió** (`herramientas/medir_rendimiento.js`: 15 enemigos juntos, Cataclismo y luego Torbellino, pantalla de celular 1688×780)
| Parte | Costo encontrado |
|---|---|
| Simulación (física, IA, **cálculo de daño de área**) | 0.1–0.24 ms por cuadro: **no es el problema** |
| **Suelo y decorado del fondo** | **844 + 159 operaciones de dibujo en CADA cuadro**: se dibujaban las piedras, pasto, flores y árboles de TODO el nivel (en el nivel 5 son 11 000 px), aunque no se vieran. Era el mayor costo fijo. |
| **Partículas** | hasta **430** vivas; un solo cuadro con impacto de área creaba **230 objetos nuevos** (cada golpe a cada enemigo: 8–22 chispas + número de daño; muerte: 18 más; explosión: 60 + 30 de polvo) |
| Efectos (anillos, arcos, partículas, textos) | 462 operaciones en el peor cuadro |
| Dibujo de los 15 enemigos | 338 operaciones (todos estaban en pantalla) |
| Textos | ~95 dibujos de texto por cuadro (números de daño + HUD) |
| Sombras borrosas (`shadowBlur`) | 11 en el peor cuadro (cartel del combo, arcos del Torbellino, orbes, corte volador). Es lo más caro de dibujar en un celular. |
| Listas nuevas | cada cuadro se creaban 5 listas nuevas con `filter` y una copia ordenada de los jugadores |

**Qué se cambió (sin tocar la jugabilidad)**
- **No dibujar fuera de pantalla:** suelo, piedras, pasto, flores, árboles, plataformas y decorados de los 4 mundos; enemigos, proyectiles, monedas, partículas y textos (`U.rangoVisibleX` en `js/utilidades.js`).
- **Pool de partículas:** las partículas terminadas se guardan y se reutilizan (hasta 800) en vez de crear objetos nuevos.
- **Límites en celular** (`config/interfaz.js` → `efectos`): máximo 180 partículas (laptop 450), la mitad de partículas por evento (laptop todas), máximo 14 textos flotantes (laptop 30; los grandes reemplazan al más viejo) y **sin sombras borrosas** en celular.
- **Sin listas nuevas por cuadro:** los efectos terminados se quitan "en el lugar" y los jugadores se dibujan sin copiar ni ordenar.
- **No recalcular:** el degradado de la tierra de la isla se crea una sola vez.
- **Líder atrasado:** si un cuadro del líder tarda más de 34 ms, el envío de ese cuadro pasa al siguiente (la simulación no espera al envío) y durante 1 s manda 12 snapshots/s; después vuelve solo a 20 (`config/red.js` → `liderAtrasado`).

**Antes → después (peor cuadro, 15 enemigos + Cataclismo)**
| | Antes | Después (laptop) | Después (celular) |
|---|---|---|---|
| Operaciones de dibujo | 2090 | **1211** (−42%) | **959** (−54%) |
| Partículas vivas | 430 | 430 | **180** |
| Objetos nuevos en un cuadro (6 enemigos) | 230 (todos creados) | 230 (reutilizados del pool) | **119** (reutilizados) |
| Sombras borrosas | 11 | 11 | **0** |
| Suelo + decorado | 1003 ops | solo lo visible | solo lo visible |
| Listas nuevas por cuadro | 6 | 0 | 0 |

**Panel de depuración: "PEOR MOMENTO (esta partida)"** — se reinicia en cada partida y no cuenta el primer cuadro después de una pausa o carga:
- FPS mínimo (por segundo completo), cuadro más largo en ms con **cuántos enemigos y efectos** había en ese instante, snapshot más grande, mínimo de snapshots/s (en línea), cola máxima de envío. Abajo: enemigos y efectos de ahora.

**Nuevos valores**
- `config/interfaz.js` → `efectos.celular: { maxParticulas: 180, factorParticulas: 0.5, maxTextos: 14, sinSombras: true }`, `efectos.laptop: { maxParticulas: 450, factorParticulas: 1, maxTextos: 30, sinSombras: false }`.
- `config/red.js` → `liderAtrasado: { cuadroMs: 34, segundos: 1, estadosPorSegundo: 12 }`.

**Cómo probar**
- Jugar un nivel alto de la Isla (5 o más) en el celular, juntar muchos enemigos y usar Cataclismo y Torbellino. Abrir el panel (F3 / 5 toques) y mirar "PEOR MOMENTO": FPS mínimo y cuadro más largo (con cuántos enemigos y efectos).
- En la consola del navegador: `await fetch('herramientas/medir_rendimiento.js').then(r => r.text()).then(eval); medirRendimiento({ enemigos: 15 })`.
- Si en el celular se ve muy simple, subir `factorParticulas` o poner `sinSombras: false` en `config/interfaz.js`.

**Límites**
- Las mediciones de tiempo se hicieron en una laptop; en el celular solo se puede comparar con el panel (FPS mínimo y cuadro más largo).
- En celular los brillos (sombras borrosas) de combos, orbes y bolas de fuego no se ven, y hay la mitad de chispas.

---

## 11. Reloj de envío del líder, snapshots "solo cambios" y panel de rendimiento

**Lo que mostraba la grabación del invitado:** 45–60 FPS; en peleas grandes los snapshots recibidos bajaban de 20 a 11–13 por segundo y subían a 1100–1250 bytes; el ping de los mensajes subía a 130–590 ms mientras el ida y vuelta real de WebRTC era de 14–69 ms (conexión directa UDP, cola vacía).

**Qué se encontró**
- **11–13 snapshots/s:** lo causaba una regla de la sección 10 ("líder atrasado"). Cuando un cuadro del líder pasaba de 34 ms, bajaba el envío a **12 por segundo** durante 1 s y además saltaba el envío de ese cuadro. En peleas grandes eso coincide exactamente con lo medido. El envío iba atado al dibujo.
- **Ping alto con la red bien:** el ping ya se respondía en el manejador de mensajes (no en el bucle), pero el navegador solo atiende un mensaje cuando el hilo principal está libre. Si el juego ocupa el hilo (dibujo, simulación, recolección de basura), el mensaje espera. Por eso el ping de los mensajes subía y el de WebRTC no. Ahora el panel muestra ese **bloqueo del hilo** de cada lado.
- **Snapshots grandes:** se mandaban todos los campos de cada enemigo y jugador en cada snapshot, aunque no cambiaran (dirección, estado, vida, tipo, vida máxima, animación…).
- **Mensaje de efectos enorme:** en un Cataclismo con 15 enemigos, el mensaje de efectos (canal fiable) llegaba a **3269 bytes**: coordenadas con decimales, nombres largos y hasta 17 sacudidas de cámara por envío.
- **Objetos nuevos en cada cuadro del invitado:** al dibujar, el invitado creaba listas y objetos nuevos para enemigos, proyectiles, monedas y corazones, y buscaba cada enemigo en una lista (`find`) en cada cuadro. Esto genera pausas de recolección de basura en el celular.
- **Simulación del líder** con 15 enemigos + Cataclismo: 0.03 ms de media y 1.5 ms de máximo por paso. El cálculo de daño no es el problema.

**Qué se cambió (sin tocar la jugabilidad)**
- **Reloj de envío propio** (`config/red.js` → `relojEnvio.activo`): un temporizador a 20 Hz exactos avanza la simulación hasta "ahora" y manda el snapshot, sin esperar al dibujo. El dibujo también avanza la simulación hasta "ahora" (lo que llegue primero). Con la pestaña del líder oculta el juego queda quieto, como antes.
- **Omitir dibujo antes que envío** (`omitirDibujo`): si el líder baja de 40 FPS, dibuja un cuadro sí y uno no; los snapshots siguen a 20 por segundo. Las reglas viejas `liderLento` y `liderAtrasado` ya no se usan con el reloj.
- **Snapshots "solo cambios"** (`compacto.repetirCambios: 3`, `cadaClave: 20`): cada cosa manda un mapa de bits y solo los campos que cambiaron. Cada cambio se repite en 3 snapshots seguidos (por si se pierde uno) y cada cosa va completa una vez por segundo, repartida en snapshots distintos. Las velocidades se redondean de 10 en 10 (solo se usan para la pose). Un snapshot viejo que llega tarde se descarta.
- **Efectos en formato corto:** números enteros, nombres de 1–2 letras, tipo como número y una sola sacudida (la más fuerte) por envío.
- **Invitado sin objetos nuevos por cuadro:** reutiliza las listas y los objetos de enemigos, proyectiles, monedas y corazones; las búsquedas por id se arman una vez por snapshot.
- **Ping:** se sigue respondiendo enseguida en el manejador de mensajes, por su canal propio. Cada respuesta incluye el **bloqueo del hilo** del que responde.

**Panel de depuración** (ahora en dos columnas; F3 o 5 toques en la esquina superior izquierda)
- **RED:** rol, ping de los mensajes, ida y vuelta de WebRTC, **bloqueo del hilo del otro**, **snapshots ENVIADOS/s (líder) o RECIBIDOS/s (invitado)**, tamaño, conexión, canal rápido, TURN, colas, descartados y modo de envío.
- **RENDIMIENTO (prom / máx por cuadro):** FPS, **simulación**, **dibujo**, **armado y envío de snapshots** (ms), **bloqueo del hilo** de este equipo, **cuadros sin dibujar/s**, enemigos y efectos de ahora.
- **PEOR MOMENTO:** FPS mínimo, cuadro más largo con sim/dibujo/red de ese cuadro y cuántos enemigos y efectos había, bloqueo máximo del hilo, snapshot más grande, mínimo de snapshots/s y cola máxima.
- **Cómo leerlo:** si el líder dice ~20 enviados/s y el invitado recibe 11–13, se pierden en la red. Si el líder ya envía 11–13, el líder se atrasa. Si el ping de mensajes es mucho mayor que el de WebRTC, mira el "bloqueo del hilo" de cada lado: ese es el que tarda.

**Antes → después (medido en el navegador)**
| | Antes | Después |
|---|---|---|
| Snapshots/s en peleas grandes | 12 (por la regla "líder atrasado") | **20** (reloj propio; probado incluso sin dibujar nada) |
| Snapshot típico, 12 enemigos peleando | 987 bytes | **492 bytes** (95% por debajo de 743) |
| Snapshot más grande (después del primer segundo) | 1407 bytes | **1072 bytes** (los 3 primeros de una partida pesan ~1450 porque todo es nuevo) |
| Mensaje de efectos, Cataclismo con 15 enemigos | 3269 bytes (promedio 583) | **1421 bytes (promedio 267)** |
| Sacudidas de cámara por envío | hasta 17 | **1** |
| Armado + envío de un snapshot (líder) | — | 0.05–0.18 ms |
| Simulación del líder por paso (15 enemigos + Cataclismo) | 0.03 ms prom., 1.5 ms máx. | igual (no era el problema) |
| Objetos y listas nuevas por cuadro en el invitado | 4 listas + 1 objeto por proyectil/moneda/corazón + búsquedas `find` | **0** (se reutilizan) |
| Pérdida del 10% de snapshots | — | el invitado reconstruye todo (errores momentáneos que se corrigen solos en ≤1 s) |

**Nuevos valores (`config/red.js`)**
- `relojEnvio: { activo: true }`
- `omitirDibujo: { activo: true, fpsMinimo: 40 }`
- `compacto: { activo: true, repetirCambios: 3, cadaClave: 20, avisoBytes: 1500 }` (reemplaza a `repetirFijosNuevos`)

**Cómo probar**
1. Subir los cambios a la web y abrir el juego en los dos dispositivos.
2. Abrir el panel en los dos y jugar un nivel alto con muchos enemigos, usando Cataclismo y Torbellino.
3. Comparar los **snapshots ENVIADOS/s** del líder con los **RECIBIDOS/s** del invitado, y el **bloqueo del hilo** de cada lado con la diferencia entre el ping de mensajes y el de WebRTC.
4. Mirar en el líder el "PEOR MOMENTO": qué parte (sim, dibujo o red) pesa en el cuadro más largo.
- Para volver al sistema anterior: `relojEnvio.activo: false` (y `compacto.activo: false` para el formato completo).

**Límites**
- Con pérdidas muy altas (30% o más) algún dato puede verse viejo hasta 1 s, hasta que esa cosa vuelve a ir completa.
- El ping de los mensajes siempre incluye la espera del hilo principal de los dos lados (así funciona el navegador). La medida "solo red" es la de WebRTC; el panel muestra las dos y el bloqueo de cada lado.
- La pestaña del líder debe seguir visible: si se oculta, el juego queda quieto para los dos (igual que antes).

---

## 12. Fuente única de personajes, versión del juego, cuadros de enfriamiento y medición de red

### Por qué la invitada veía un Dudu viejo (pálido, rosado y con guantes rojos)
- Ese Dudu es el sticker viejo `assets/personajes/dudu.png`.
- El juego dibujaba a los jugadores con las hojas animadas, pero **si las hojas no estaban listas en ese celular, cambiaba sin avisar al sticker viejo**.
- En un celular eso puede pasar por **memoria**: las 21 hojas (2172 px de ancho) ocupan ~131 MB ya decodificadas. También puede pasar por la **caché**: GitHub Pages deja los archivos guardados unos 10 minutos.
- Además, **la selección de personaje, la sala en línea, el avatar del HUD y la tienda siempre usaban los stickers viejos**.
- El jugador remoto se dibujaba con el mismo código que el local (mismas hojas y escala, sin tinte). Solo tiene la transparencia que ya existía para todos: parpadeo al ser invulnerable y semitransparente al estar "muerto".

### Auditoría (antes → ahora)
| Pantalla | Antes | Ahora |
|---|---|---|
| Selección de personaje | sticker `bubu.png` / `dudu.png` (`<img>`) | primer cuadro de reposo de la hoja (lienzo), desde `config/personajes.js` |
| Sala en línea (conectado) | sticker | igual que la selección |
| Avatar del HUD | sticker | cuadro de reposo de la hoja |
| Vista previa de la tienda | sticker con ropa | cuadro de reposo de la hoja con ropa |
| Jugador local y remoto | hojas animadas; si fallaban, **sticker viejo sin avisar** | hojas animadas; si fallan, un círculo con "?" y el **error en el panel** |
| Resultados | sin personajes | sin personajes |

### Cambios
- **`config/personajes.js`** (nuevo): la única entrada del juego a las hojas de Bubu y Dudu. Las hojas, cuadros y escalas siguen definidos en `js/prueba/animaciones.js`, que también usa la página de prueba (no se tocó).
- **Hojas para celular:** `assets/personajes/movil/` tiene las 21 hojas a mitad de tamaño. En celular se usan esas: **la memoria baja de 131 MB a 33 MB**. Las originales no cambian y se siguen usando en laptop.
- **Precarga y verificación:** todas las hojas se cargan antes de empezar. Si alguna no carga, no se puede decodificar o no tiene cuadros, el panel de depuración lo muestra en rojo ("Hojas de sprites: N con error" y cuáles). Nunca se usa una imagen vieja.
- **Versión del juego:** `VERSION_VISIBLE` (hoy `1.00`, se ve como "v1.00") y `VERSION_JUEGO` (técnica, `2026.11.10-v1.00`) en `index.html` (ver sección 18). Se agrega como `?v=` a todos los JS, al CSS y a las hojas de sprites. **Hay que cambiarla en cada actualización.** No hay service worker ni manifest.
- **Versiones en línea:** al conectarse, el líder y el invitado intercambian versiones. Si son distintas:
  - el invitado ve: "Tu versión es distinta a la del líder, recarga la página";
  - el líder ve que el invitado tiene otra versión;
  - y queda marcado en el panel y junto al ping.
- **Cuadros de enfriamiento:** escala **2.0 en celular** (antes 1.35; laptop sin cambios, 1.1), opacidad **0.8** (`config/interfaz.js` → `habilidades`). El número de enfriamiento crece con el cuadro y tiene contorno oscuro. Los combos siguen en una segunda fila. Si la barra del jefe no cabe arriba, baja hasta debajo de los cuadros. No tapan el botón Pausa (la barra del jugador 2 ya se corre a la izquierda) ni los controles táctiles. *(Cambiado en la sección 13: ahora 4.0 en celular y 2.2 en laptop.)*
- **Medición de red** (sin cambiar el envío ni la interpolación):
  - El ping en pantalla y en el panel es el **promedio de los últimos 2 s**, con su **variación** (jitter).
  - El panel muestra **snapshots enviados y recibidos** en los dos equipos, con el % perdido. Cada respuesta de ping lleva los números del otro equipo.
  - **"Conexión inestable"** (en el panel y junto al ping) si el ping pasa de 250 ms, la variación de 80 ms o se pierde más del 20% de los snapshots (`config/interfaz.js` → `medicion`).
  - Botón **"Copiar registro"** debajo del panel. Copia en texto simple, segundo a segundo, los últimos 5 minutos: hora, rol, ping, variación, ida y vuelta de la red, snapshots enviados y recibidos, bytes, FPS, cola, conexión (directa/TURN) y bloqueo del hilo, con la versión de cada uno. Funciona en celular y laptop, en el líder y en el invitado.

### Tamaños de las hojas
| Hoja | Original | Celular |
|---|---|---|
| bubu caido, caminar, doble_salto, espada, golpe_suelo, lanzar_cuchilla, reposo | 2172×724 (0.63–0.88 MB) | 1086×362 (0.19–0.25 MB) |
| bubu agacharse | 1774×887 (0.57 MB) | 887×444 (0.17 MB) |
| bubu dash | 1352×1024 (0.43 MB) | 676×512 (0.12 MB) |
| bubu herido | 1536×1024 (1.11 MB) | 768×512 (0.17 MB) |
| dudu caido, caminar, dash, doble_salto, espada, golpe_suelo, lanzar_cuchilla, reposo, saltar | 2172×724 (0.68–0.94 MB) | 1086×362 (0.19–0.25 MB) |
| dudu agacharse, herido | 1774×887 (0.55–0.70 MB) | 887×444 (0.15–0.19 MB) |
| **Memoria al decodificar (todas)** | **131 MB** | **33 MB** |

### Movido a `_archivo_viejo/` (no se borró nada)
| Archivo | Motivo |
|---|---|
| `assets/personajes/bubu.png`, `dudu.png` | Stickers viejos. Ninguna pantalla los usa ya (solo los mencionaba el README, que se actualizó). |
| `cuadros_datos.js` (raíz) | Copia suelta; el juego y la página de prueba usan `js/prueba/cuadros_datos.js`. |
| `js/red/red.js` | Red antigua con WebSocket ("fase 2"), nunca usada; ya no se carga. |
| `codigo/personajes_imagen_fija.js` | Copia del dibujo anterior con la imagen fija y el respaldo silencioso. |

Sin mover (dudosos, para decidir): `assets/personajes/originales/` (fotos de los stickers) y el botón de pausa táctil "II" (oculto). No había `console.log` sobrantes en el juego (solo en la herramienta `simular_jefe.js`, que es su salida) ni líneas de código comentadas.

### Cómo probar
- **Celular (pestaña privada / incógnito, para que no haya nada en caché):**
  1. Abrir la web y elegir "Niveles en solitario": los dos retratos deben ser el panda blanco con moño y el oso marrón de las hojas.
  2. Jugar: los cuadros de habilidades deben verse al doble de tamaño y el número de enfriamiento debe leerse bien.
  3. Abrir el panel (5 toques en la esquina superior izquierda): "versión 2026.11.09-1", "Hojas de sprites: todas bien (versión celular)".
- **Laptop:** lo mismo con F3. Los cuadros de habilidades quedan del tamaño de antes.
- **En línea:** los dos dispositivos deben mostrar la misma versión en el panel. Si no, aparece el aviso y hay que recargar. El panel muestra el ping promedio, la variación, los enviados y recibidos y, si corresponde, "Conexión inestable". Tras jugar, tocar **"Copiar registro"** en cada dispositivo y pegarlo en un mensaje.
- **Al subir cambios:** cambiar `VERSION_JUEGO` en `index.html`.


## 13. Cuadros de enfriamiento al doble (celular y laptop) y acomodo automático

Los cuadros de habilidades y combos que se ven **debajo de la barra de vida** (no los botones táctiles) eran muy pequeños para leer los segundos. Ahora miden el **doble que en la versión anterior** en los dos tipos de pantalla.

### Qué cambió
- `config/interfaz.js` → `habilidades` (se mantienen los mismos nombres):
  - `escalaCelular: 4.0` (antes 2.0) — con controles táctiles.
  - `escalaLaptop: 2.2` (antes 1.1) — laptop / PC.
  - `opacidad: 0.8` (sin cambios; usar entre 0.75 y 0.85).
  - Nuevos: `achicarHasta: 0.4`, `separacionObstaculos: 8` (px) y `altoMaximo: 0.65`.
- `js/ui/hud.js`: los cuadros **no tapan** el joystick (en su lugar de reposo), los botones de habilidad, salto y revivir, el botón "Pausa", ni las monedas, "Revivir ♥♥" y "Nivel · Tramo" del centro. Si chocan:
  1. la fila de combos (segunda fila) se corre hacia el centro (en celular se corre a la derecha del joystick);
  2. si aun así no cabe, los cuadros se achican en pasos de 5% hasta que quepan (nunca menos de `achicarHasta`).
  Igual para el jugador 1 (izquierda) y el jugador 2 (derecha). Nunca pasan la mitad de la pantalla.
- Si los cuadros llegan hasta donde iría la barra del jefe, la barra baja debajo de ellos.
- El número de segundos crece con el cuadro y tiene contorno oscuro (como antes).
- Las posiciones del joystick, los botones y la Pausa se miden como mucho una vez por segundo (no afecta el rendimiento).

### Cómo se ve (probado)
| Pantalla | Tamaño | Escala usada |
|---|---|---|
| Laptop 1366×768, solitario y pareja | ~61–70 px | 2.2 completa, los dos jugadores |
| Celular 844×390, solitario | ~65 px | 4.0 completa (combos corridos a la derecha del joystick) |
| Celular 844×390, pareja (jugador 2 sobre los botones) | 65 / 52 px | J1 4.0 · J2 3.2 |
| Celular pequeño 667×375, pareja | 50 / 34 px | J1 3.2 · J2 2.2 |

### Cómo ajustarlo
- Más grandes o más chicos: cambiar `escalaCelular` o `escalaLaptop` en `config/interfaz.js`.
- Más o menos transparentes: `opacidad`.
- Más espacio libre alrededor del joystick, los botones y la Pausa: `separacionObstaculos`.
- Si se prefiere que no se achiquen tanto (aunque tapen algo): subir `achicarHasta` (por ejemplo 0.7).

### Cómo probar
- **Celular (horizontal, pestaña privada):** jugar en solitario y usar H3 y H4: los cuadros se ven grandes, con el número de segundos bien legible, sin tapar el joystick ni los botones. En el panel (5 toques arriba a la izquierda) debe decir "versión 2026.11.10-1".
- **Laptop:** lo mismo (panel con F3). En pareja local, los cuadros de Dudu quedan a la izquierda del botón "Pausa".
- **En línea:** como invitado (Dudu) en celular, los cuadros de la derecha se achican un poco para no tapar los botones H3 y H4.
- **Respaldo:** etiqueta de git `respaldo-antes-cuadros-enfriamiento-x2-ambos`.

## 14. Menos efectos y calidad automática, texto del tramo más grande en celular y monedas en el suelo

Versión `2026.11.10-3`. Respaldo: etiqueta de git `respaldo-antes-efectos-calidad-monedas`. No cambió el daño, el balance, los controles, la red, la tienda, los mundos ni los niveles.

### 1. Menos efectos y calidad adaptable (`js/dibujo/efectos.js`, `config/interfaz.js`)
- **Tope de efectos a la vez** (partículas + textos + efectos de área + carteles): `efectos.celular.topeTotal: 120`, `efectos.laptop.topeTotal: 300`. Al llegar al tope se descartan primero las **partículas más viejas**, después los textos de menor importancia ("¡PUM!", "+1"). Los anillos, las ondas, los arcos y los carteles de las habilidades **nunca se descartan**: Cataclismo sigue con sus dos anillos, el destello y la sacudida.
- **Calidad automática** (`calidad` en `config/interfaz.js`): alta → media → baja si los FPS quedan **bajo 45 durante 2 s**; sube un nivel si quedan **sobre 55 durante 5 s**. Solo cuenta mientras se juega (no en pausa ni con la pestaña oculta). Cada dispositivo decide la suya, también en línea.

  | Nivel | Partículas por efecto | Tope | Brillo (shadowBlur) | Efectos menores (polvo, chispas pequeñas, "¡PUM!", anillo del doble salto) |
  |---|---|---|---|---|
  | alta | 100% | 100% | sí en laptop (en celular siempre apagado) | sí |
  | media | 60% | 75% | no | sí |
  | baja | 30% | 50% | no | no |
- **Números de daño juntos:** los golpes al mismo enemigo dentro de `efectos.juntarDanioMs: 150` ms se suman en **un solo número** (pasa a grande desde 40). El golpe lleva el número del enemigo (`quien`); en línea viaja dentro del mismo efecto, sin cambios en la red.
- **Pool:** partículas, textos y anillos se reutilizan (no se crean objetos nuevos). En celular el brillo borroso sigue apagado; en laptop también se apaga en calidad media o baja. No se usan filtros (`ctx.filter`).
- **Panel de depuración** (F3 o 5 toques arriba a la izquierda), columna RENDIMIENTO: "Calidad", "tope de efectos", "Animaciones activas" con el desglose (partículas, números de daño, otros textos, área, carteles, monedas, corazones, proyectiles, enemigos) y, en "PEOR MOMENTO", el **máximo de animaciones** de la partida con su desglose.

**Cataclismo con 25 enemigos (máximo de animaciones a la vez):**

| | Laptop antes | Laptop ahora (alta / media / baja) | Celular antes | Celular ahora (alta / media / baja) |
|---|---|---|---|---|
| Partículas | 450 | 267 / 192 / 120 | 180 | 103 / 73 / 43 |
| Números de daño y textos | 30 | 30 / 30 / 27 | 14 | 14 / 14 / 14 |
| Efectos de área | 2 | 2 | 2 | 2 |
| Carteles | 1 | 1 | 1 | 1 |
| Monedas | 97 | 18–25 | 97 | 16–25 |
| Proyectiles | 6 | 6–8 | 6 | 4–6 |
| Enemigos | 25 | 25 | 25 | 25 |
| **Total** | **611** | **350 / 278 / 201** | **325** | **166 / 137 / 107** |

### 2. Limpieza (solo efectos y animaciones)
- No había `console.log`, líneas de código comentadas ni funciones repetidas en el código de efectos y dibujo.
- Se quitó el caso vacío `case 'avanzar': break;` de los efectos (no hacía nada). La versión anterior completa quedó en `_archivo_viejo/codigo/efectos_antes_de_calidad.js`.
- Sin tocar (dudosos): el evento `corazonAparece` se emite pero nada lo escucha (quizá para un sonido futuro); `U.dist` no se usa (es una utilidad general, no de efectos).

### 3. Texto "Nivel X · Tramo Y/Z" más grande en celular (`js/ui/hud.js`)
- `config/interfaz.js` → `textoTramo: { escalaCelular: 2.0, escalaLaptop: 1.0 }` (laptop igual que antes).
- Va debajo de las monedas (o debajo de "Revivir ♥♥" en pareja). Si no cabe entre las barras de vida (con el aviso COMBO) y el botón Pausa, se achica, nunca menos que el tamaño de laptop. Los cuadros de habilidades lo esquivan. Los avisos de oleada van al centro de la pantalla y no lo tocan.

### 4. Monedas: una por enemigo y quietas en el suelo (`js/logica/mundo.js`, `config/balance.js`)
- `config/balance.js` → `monedas`: `monedasPorEnemigo: 1`, `duracionMonedaSuelo: 10`, `parpadeoMoneda: 3`, `radioRecogida: { celular: 45, laptop: 20 }` (px alrededor del cuerpo; en línea se usa el de celular).
- Todos los enemigos (normales, arqueros, magos, ninjas, espadachines, aves y refuerzos) sueltan 1 moneda. Cae al suelo o a la plataforma donde estaba, **sin imán**, y se queda quieta. Se recoge tocándola (en pareja, el primero que la toque). Se mantiene el "+1" y el pulso del contador.
- En línea el líder decide dónde caen y quién las recoge; el invitado las ve por el snapshot de siempre y cuenta su parpadeo desde que le aparecen.
- **Jefe sin cambios:** sigue soltando sus monedas **con imán** (Gigante 80, Arquero Maestro 90, Mago Cósmico 100, Ninja Sombra 110). Sin imán y con 10 s, se perderían casi todas.
- `CONFIG.enemigos[...].monedas` (`js/config.js`) ya no se usa; se dejó como referencia.
- El nivel termina 4 s después del último enemigo aunque quede una moneda en el suelo (regla de antes, sin cambios).

**Antes por enemigo:** normal 3 · arquero 4 · mago 5 · espadachín 4 · ave 4 · ninja 5 (los refuerzos, según su tipo).

**Monedas por nivel, antes y ahora** (si se recogen todas; en pareja se juntan en un solo contador):

| Nivel | Enemigos solo / pareja | Monedas antes solo / pareja | Ahora solo / pareja | + bono | + jefe |
|---|---|---|---|---|---|
| Isla 1 | 133 / 199 | 463 / 677 | 133 / 199 | 60 | — |
| Isla 2 | 167 / 243 | 589 / 825 | 167 / 243 | 60 | — |
| Isla 3 | 202 / 284 | 702 / 972 | 202 / 284 | 60 | — |
| Isla 4 | 243 / 336 | 923 / 1251 | 243 / 336 | 60 | — |
| Isla 5 | 282 / 383 | 1076 / 1463 | 282 / 383 | 60 | — |
| Isla 6 | 292 / 394 | 1114 / 1509 | 292 / 394 | 60 | — |
| Isla 7 | 298 / 398 | 1153 / 1541 | 298 / 398 | 60 | — |
| Isla 8 | 342 / 451 | 1313 / 1749 | 342 / 451 | 60 | — |
| Isla 9 | 348 / 454 | 1318 / 1735 | 348 / 454 | 60 | — |
| Isla 10 | 289 / 380 | 1131 / 1465 | 289 / 380 | 60 | 80 |
| Cielo | 16 / 25 | 57 / 85 | 16 / 25 | 60 | 90 |
| Espacio | 15 / 23 | 61 / 88 | 15 / 23 | 60 | 100 |
| Ciudad | 16 / 25 | 73 / 115 | 16 / 25 | 60 | 110 |

Los refuerzos de la pelea con el jefe dan 1 moneda cada uno (antes 3 a 5); cuántos salen depende de cuánto dure la pelea. Ahora se gana entre **3,5 y 4,5 veces menos** por enemigo. Los precios de la tienda no cambiaron.

### Cómo probar
- **Celular (horizontal, pestaña privada):** el panel debe decir "versión 2026.11.10-3" y "Calidad: alta (automática) · tope de efectos 120 (celular)". Lanzar Cataclismo entre muchos enemigos: se ven los anillos y el destello, con menos chispas, y un número de daño por enemigo. El texto "Nivel 1 · Tramo X/7" se ve el doble de grande, debajo de las monedas. Las monedas quedan en el suelo: hay que acercarse para tomarlas; a los 7 s parpadean y a los 10 s desaparecen.
- **Laptop (F3):** "tope de efectos 300 (laptop)". El tramo queda del tamaño de antes. En una laptop lenta, la calidad pasa sola a "media" o "baja" y vuelve a "alta" cuando mejora.
- **Pareja / en línea:** la moneda es para el primero que la toque; en línea el invitado ve las mismas monedas y su parpadeo. Cada dispositivo muestra su propia calidad en el panel.

## 15. Cuadros iguales en los dos lados, pantalla completa, menos tirones y plataformas en línea

Versión `2026.11.10-5`. Respaldo: etiqueta de git `respaldo-antes-pantalla-completa-plataformas`. No cambiaron el daño, el balance, los controles, la tienda, los mundos, los niveles ni las monedas. Tampoco las alturas de salto, las velocidades ni la gravedad.

### 1. Cuadros de enfriamiento (`config/interfaz.js` → `habilidades`, `js/ui/hud.js`)
- Escalas: **celular 4.0 → 2.6** (65%) y **laptop 2.2 → 1.76** (80%).
- **Por qué el jugador 1 se veía más grande:** cada lado buscaba por su cuenta el tamaño que cabía. El jugador 2 tiene encima los botones táctiles (y en pareja el texto del centro), así que se achicaba solo (por ejemplo, 4.0 a la izquierda y 3.2 a la derecha).
- **Arreglo:** se busca el tamaño que cabe en cada lado y se usa **el menor para los dos**. Medido: celular 42 px y 42 px; laptop 56 px y 56 px.
- El acomodo se guarda y solo se recalcula si cambia la pantalla o algún obstáculo (como mucho una vez por segundo). Siguen sin tapar las barras, las monedas, el texto del tramo, la Pausa, el icono de pantalla completa, el joystick ni los botones.

### 2. Pantalla completa (`js/ui/pausa.js` → `PantallaCompleta`, `config/interfaz.js` → `pantallaCompleta`)
- **Icono pequeño** debajo del botón "Pausa" (34 px en celular, 28 px en laptop, opacidad 0,6); solo se ve mientras se juega.
- **Botón** "Pantalla completa" / "Salir de pantalla completa" en los tres menús de pausa (solitario/pareja, líder e invitado). El texto cambia solo.
- **Tecla F** en laptop (no actúa mientras se escribe un código). Aparece en "Cómo jugar" (tablas de PC y de celular).
- Si el navegador no la permite (por ejemplo, iPhone), **no se muestran** el icono ni el botón, y la tecla F avisa "Este navegador no permite pantalla completa".
- En celular, al entrar intenta fijar la pantalla en **horizontal** (`bloquearHorizontal: true`), si el navegador lo permite.
- El botón de pantalla completa del menú principal usa este mismo código.

### 3. Tirones en celular
- **Lienzo:** `config/interfaz.js` → `lienzo: { dprMax: 2, anchoMaxCelular: 1280, anchoMaxLaptop: 0 }`. En un celular de 844×390 con devicePixelRatio 3: **antes 1688×780 (1,3 millones de píxeles), ahora 1280×591 (0,76 millones; 42% menos)**. El CSS lo estira a la pantalla. El HUD se calcula con el alto del lienzo, así que los textos y los cuadros se ven del mismo tamaño (probado: legibles). En laptop no cambia.
- **Registro de atrasos** (`config/interfaz.js` → `rendimiento`): con `PerformanceObserver` de "longtask" se guarda cada bloqueo de 50 ms o más. Donde no existe (por ejemplo, iPhone) se usa el temporizador del panel. También se guarda cada cuadro que tarda 100 ms o más ("cuadro"), aunque no sea culpa del código. De cada atraso se guardan la hora, los ms, la memoria de JavaScript (si el navegador la da) y si en ese momento se dibujó **por primera vez** una hoja o un destello. Se ve en el panel ("PEOR MOMENTO": cantidad y el mayor) y al final de "Copiar registro", junto con el tamaño del lienzo y la calidad.
- **Precarga:** cada hoja se **decodifica** al cargar (`img.decode`) y se dibuja una vez en el lienzo del juego (la sube a la tarjeta gráfica). Además se preparan los **destellos** de "herido" (blanco y rojo) y la **estela del dash**, que antes se creaban la primera vez que pasaban, en plena pelea (12 lienzos, ~270 ms dentro de la pantalla de carga).
- **Objetos nuevos en cada cuadro — corregidos:** listas de enemigos, proyectiles, golpes, monedas y corazones (ahora se limpian en la misma lista); el objeto de ropa equipada del dibujo; el rango visible de la cámara; el cuadro de animación de cada jugador; el desglose del panel; la lista de obstáculos, el acomodo y los anchos de texto del HUD.
- **Objetos nuevos en cada cuadro — quedan** (cambiarlos tocaría controles o golpes): la lectura de controles (un `EstadoControl` y su lista de habilidades por jugador y por paso), `objetivosDe` (una lista por golpe activo), `jugadores.filter` en la separación de la pareja y en las oleadas, el objeto que elige la animación de cada jugador y los textos del HUD. Son pocos y pequeños.

### 4. Plataformas en celular (`js/red/sincronizacion.js`, `config/red.js` → `prediccion`)
- **Diagnóstico** con una simulación del líder y el invitado (ping de 60 a 200 ms, cuadros de celular de 16 a 130 ms, salto doble a una plataforma):
  - **Solitario y pareja local en celular: no pasa.** El juego ya calcula en pasos fijos de 1/60 s (como mucho 5 por cuadro) y detecta el cruce de la plataforma desde arriba aunque el cuadro se atrase.
  - **En línea, como invitado: sí pasa.** El líder lo tenía sobre la plataforma, pero en el celular del invitado quedaba hasta ~155 px más abajo, subía y volvía a caer.
  - **Causa principal (b):** la corrección del invitado con la posición del líder movía a Dudu poco a poco hacia arriba mientras su gravedad lo bajaba. Quedaba justo bajo el borde y la plataforma ya no lo detectaba, así que caía y se repetía. Probado: arreglando solo esto, ya queda bien.
  - **Causa secundaria (a):** la predicción del invitado usaba el tiempo variable de cada cuadro (el líder usa pasos fijos), así que su salto salía distinto y a veces no llegaba a la plataforma.
- **Arreglo:**
  - La predicción del invitado usa **pasos fijos de 1/60 s** con acumulador (como mucho 5 por cuadro), igual que el líder.
  - La corrección es **suave y con tolerancia:** si los dos dicen "parado" y la diferencia de altura es menor que `toleranciaSueloPx` (12 px), no se corrige ni cambia "sobre el suelo".
  - Una corrección nunca hunde al personaje bajo una plataforma.
  - Si el líder lo tiene parado en una plataforma o el suelo y aquí está a menos de 12 px bajando, queda parado ahí.
- Resultado en la simulación: **0 cuadros debajo de la plataforma** en todos los casos (antes, todos los cuadros medidos).
- Valores nuevos en `config/red.js` → `prediccion`: `pasosFijos: true`, `maxPasosPorCuadro: 5`, `suavizado: 10`, `zonaMuertaPx: 2`, `toleranciaSueloPx: 12`, `saltoDirectoPx: { x: 220, y: 260 }`. Los últimos tres ya existían como números en el código.

### Cómo probar
- **Celular (horizontal, pestaña privada):** el panel (5 toques arriba a la izquierda) debe decir "versión 2026.11.10-5" y "Lienzo 1280×…". Los cuadros de Bubu y de Dudu deben medir lo mismo. Tocar el icono pequeño debajo de "Pausa": entra en pantalla completa y queda en horizontal; en el menú de pausa, "Salir de pantalla completa". En iPhone no aparecen el icono ni el botón.
- **Laptop:** F entra y sale de pantalla completa (también después de salir con Esc). "Cómo jugar" muestra la tecla F. Lienzo igual que antes.
- **En línea (invitado en celular):** subir con doble salto a una plataforma y quedarse quieto: no debe subir y caer. Tras jugar, "Copiar registro" incluye la lista de atrasos con su hora, memoria y "primera vez".

## 16. Encuadre y HUD en celular (laptop sin cambios)

Versión `2026.11.10-8`. Respaldo: etiqueta de git `respaldo-antes-encuadre-celular`. Solo dibujo e interfaz: la lógica del juego y la red no cambiaron. **En PC/laptop todo se ve igual** (comparado con capturas a 1280×800: mismo ancho de mundo, misma cámara y mismo HUD).

### 1. Encuadre (solo celular) — `config/interfaz.js` → `encuadreCelular`
- **Antes:** el ancho visible era (ancho/alto de la pantalla) × 720. Un celular 2000×900 veía **1600** unidades de mundo (y el fondo también se armaba con el alto, por eso cabían 5 islas en vez de 4). Una laptop 16:10 ve **1152**.
- **Ahora:** en una pantalla más ancha que 16:10 (`relacionLaptop: 1.6`) se ve el **mismo ancho que en la laptop (1152)**; el alto visible queda en 518 unidades. El fondo usa la misma escala que en la laptop y se corre para que su suelo coincida con el de la pantalla.
- **Cámara vertical (celular):** el suelo queda fijo al 88% del alto (`sueloEnPantalla`). Sube solo si la cabeza del personaje **local** quedaría bajo la franja del HUD (25%) o tocando el borde de arriba. Movimiento suave (`suavizado: 10`), zona muerta de 14 unidades (no tiembla) y baja otra vez al caer o aterrizar. El fondo acompaña un 25% de esa subida (parallax).
  - Límite elegido: `subidaMax: 230` (≈ 2 personajes). Con 115 (≈ 1 personaje), un doble salto desde la plataforma más alta sacaba al personaje de la pantalla ~0,5 s; con 230 nunca sale (lo más alto queda al 4% del borde). En ese punto la cabeza pasa un momento por la zona del HUD.
  - Saltar desde el suelo no mueve la cámara.
- **Cada teléfono sigue a su propio personaje** para la altura (solitario, y en línea el líder sigue a Bubu y el invitado a Dudu). A lo ancho, la cámara sigue encuadrando a los dos como siempre, para no perder al compañero.
- **No se dibuja lo que queda fuera de cámara:** enemigos (también los que vienen cayendo desde arriba), monedas, proyectiles, partículas y textos, ahora también arriba y abajo.
- **Lienzo en celular** = mundo visible (`lienzo.pxPorUnidadCelular: 1`): 2000×900 → **1152×518** (antes 1280×576). Los textos y cuadros del HUD se ven del mismo tamaño (se calculan con el alto del lienzo).

### 2. Modos
- **"Niveles en pareja" (local) no aparece en el menú del celular** (solo se oculta; el código sigue). En PC/laptop sigue igual. Pareja en línea sigue en celular.
- **Versus:** es **solo local** (dos jugadores en la misma pantalla y teclado; no hay versus en línea). La cámara ya muestra la arena completa con zoom fijo, sin seguir a nadie; no se cambió.

### 3. HUD en celular — `config/interfaz.js` → `hudCelular`
- Habilidades y combos en **una sola fila** (`unaFila`), con el HUD de como máximo **25% del alto** (`altoMaximo`). Medido a 2000×900: **43% → 23%** en pareja y 24% en solitario. Los dos lados miden igual (73 px en pareja, 78 px en solitario).
- Los combos muestran **"H1+H2" debajo del cuadro** (no encima del ícono) y el costo de maná en la esquina.
- "Revivir ♥♥" queda separado de "Nivel · Tramo" (`separacionRevivirTramo: 8`).
- La Pausa, la pantalla completa y los botones táctiles no cambiaron.

### 4. Brillos y monedas
- El HUD y las monedas **no tienen brillo** (sin `shadowBlur`). Las barras usan degradados lineales pequeños (baratos).
- La luz amarilla de arriba a la derecha es el **sol del fondo** (un degradado circular por cuadro, barato): se dejó.
- **Monedas más grandes en celular:** `monedas: { radioCelular: 13, radioLaptop: 8 }` (solo el dibujo; la zona para recogerlas no cambió).

### Cómo probar
- **Celular (horizontal):** se ven 4 islas del fondo como en la laptop. El HUD ocupa la franja de arriba (una fila). En un doble salto desde una plataforma alta, la cámara sube un poco y vuelve a bajar al aterrizar. El menú principal no muestra "Niveles en pareja". Panel (5 toques): "Lienzo 1152×…".
- **Laptop:** todo igual que antes.

## 17. Internet inestable: interpolación adaptativa, avisos y reconexión

Versión `2026.11.10-10`. Respaldo: etiqueta de git `respaldo-antes-red-inestable`. El líder sigue decidiendo todo; no cambió la lógica del juego. El canal rápido, el canal del ping y los límites de cola siguen igual.

### 1. Interpolación adaptativa — `config/red.js` → `interpolacion`
- El invitado dibuja a los demás con un "colchón" de **100 ms** con la red estable. Si la llegada de los snapshots o el ping varían mucho, sube rápido (300 ms por segundo) hasta **200 ms**. Cuando la red se estabiliza, baja **despacio** (15 ms por segundo).
- Probado con una red simulada de 30 a 150 ms: 100 → 151 → 187 → 200 ms en ~5 s; al estabilizarse, 186 → 171 → … → 100 en ~7 s, sin avisos ni saltos.
- Se ve en el panel ("Interpolación: … ms") y en "Copiar registro" (columna `interpolacion_ms`).

### 2. Nunca pantalla negra — `config/red.js` → `conexion`, `Menus.avisoRed`
- **Aviso encima del juego** (el juego sigue visible detrás), con botones **Reintentar** y **Salir**:
  - "Esperando datos del líder…": la conexión sigue (llega el ping) pero no llega el juego, por ejemplo con el juego del líder en segundo plano.
  - "Reconectando…": no llega nada, o se está intentando volver (muestra "intento n de 4").
  - "No se pudo conectar": se acabaron los intentos, la sala ya no existe o no conectó al unirse (en 20 s), con el motivo.
- Sale si no llega **ningún snapshot en 2 s** durante la partida (no durante la pausa del líder) y se quita solo cuando vuelven.
- **Al entrar o volver** a una partida, el juego aparece solo cuando ya llegó el **primer estado** del líder (las imágenes ya están cargadas desde el inicio). El líder siempre manda el estado completo a quien entra.
- Se corrigió un error que ya existía: un snapshot que no se podía rearmar (uno viejo que llega tarde por el canal rápido) hacía fallar la recepción. Ahora se descarta en silencio.

### 3. Volver a la sala tras una caída (sin perder la partida del líder)
- **Ya existía:** el líder sigue jugando cuando el invitado se va, y si el invitado vuelve con el código, Dudu reaparece con su vida.
- **Lo que fallaba y se arregló:**
  - Ante una caída, el invitado iba al menú. Ahora **reintenta solo**: 4 intentos de 8 s, con el mismo código.
  - Si el líder todavía no había notado la caída, rechazaba la conexión nueva como "sala llena". Ahora el invitado lleva una **marca de su sesión** y el líder cambia la conexión vieja por la nueva. Si la vieja lleva 1,5 s callada, también la acepta. Una tercera persona sigue viendo "sala llena".
  - Si el invitado vuelve cuando el nivel ya terminó, el líder lo manda a la sala.
- Si el líder cierra la sala ("Finalizar") el invitado va al menú como antes, sin reintentar.

### 4. Registro de conexión ("Copiar registro" → "Eventos de conexión")
Con su hora: cambios de estado ICE y de la conexión WebRTC, apertura y cierre de los DataChannel (fiable y rápido), servidor de emparejamiento conectado o perdido, errores con su tipo, caídas y su motivo, cada intento de reconexión, motivo de fallo al entrar, "no llegó ningún snapshot tras entrar", "volvieron los snapshots" y tipo de conexión (directa / TURN) cada vez que cambia.

### 5. Consejo en la pantalla "Jugar en línea"
"💡 Que cree la sala el dispositivo más potente (por ejemplo, la laptop). Ese dispositivo calcula todo el juego."

### Herramienta de prueba
`EnLinea.simularCorte(ms)` en la consola: durante ese tiempo no entra ni sale ningún mensaje del juego en ese dispositivo (como si se cortara el WiFi). `RED_CONFIG.latenciaPrueba = { ms: 45, variacion: 60 }` simula una red que sube y baja.

### Qué se probó (dos pestañas en la misma computadora, conexión real por PeerJS)
- Corte de 3,5 s en el invitado: aviso a los 2 s, se quita solo, sin reconectar.
- Corte de 9 s: aviso; a los 6 s, reconexión automática (intento 1) en ~1,6 s; el líder siguió en el mismo nivel y Dudu volvió a la partida.
- Conexión nueva del invitado con la vieja todavía abierta: el líder la aceptó y mandó el estado completo.
- El líder cierra de golpe: "Reconectando…" y luego "La sala ya no existe" con Reintentar y Salir; el juego sigue visible detrás.
- Red inestable (30–150 ms): interpolación 100 → 200 → 100 ms, sin errores.

**No se pudo probar:** dos dispositivos reales en redes distintas, datos móviles, cambio real de WiFi a datos y el TURN (el Worker solo acepta la web publicada, no `localhost`).

## 18. Expulsión del invitado, joystick fijo, textos del menú y versión v1.00

Versión **v1.00** (técnica `2026.11.10-v1.00`). Respaldo: etiqueta de git `respaldo-antes-expulsion-joystick-version`. La arquitectura en línea no cambió (el líder decide todo).

### 1. El invitado era expulsado: causa y arreglo
**Causa real (reproducida con dos pestañas):** PeerJS usa un **servidor de emparejamiento** (0.peerjs.com) solo para que los dos dispositivos se encuentren; después la partida va **directa** entre ellos. Cuando el internet parpadea, la conexión con ese servidor se cae y PeerJS avisa un error `network` ("Lost connection to server"). El código trataba ese aviso como un error grave:
- en el **invitado**, cerraba la conexión directa con el líder (que seguía funcionando), y el invitado quedaba fuera con "No se pudo conectar (motivo: network)";
- en el **líder**, cerraba la sala y le mandaba "cerrar" al invitado, que también quedaba fuera.

Por eso siempre salía el invitado, sin importar qué dispositivo creara la sala. La versión distinta **no** expulsaba (solo mostraba un aviso corto).

**Arreglo:** perder el servidor de emparejamiento ya **no toca la partida**. Se anota en el registro y el líder vuelve a conectarse a ese servidor cada 3 s, para que el invitado pueda volver si lo necesita. Probado: se cortó ese servidor en el invitado y luego en el líder, en plena partida, y la partida siguió sin cortes.

**Todos los lugares donde el invitado puede salir o desconectarse** (`js/red/enlinea.js`):

| Lugar | Umbral | Qué pasa ahora |
|---|---|---|
| Error del servidor de emparejamiento (`network`, `socket-error`, `socket-closed`, `server-error`, `disconnected`) | inmediato | **Ya no expulsa** (antes sí: era la causa). |
| ICE "disconnected" (corte momentáneo) | — | No expulsa: aviso "Reconectando…" que se quita si la conexión vuelve. |
| Silencio total del líder (lo detecta el invitado) | antes 6 s, ahora **12 s** (`conexion.silencioInvitadoSegundos`) | Reconecta solo: 4 intentos de 8 s con el mismo código. |
| Silencio total del invitado (lo detecta el líder) | antes 6 s, ahora **15 s** (`conexion.silencioLiderSegundos`) | Dudu queda fuera y puede volver con el código. |
| Sin snapshots en partida | 2 s | Solo aviso "Esperando datos…" o "Reconectando…". |
| ICE "failed" o canal cerrado | lo decide PeerJS | Reconexión automática (4 intentos). |
| No conecta al unirse | 20 s | "No se pudo conectar", con Reintentar y Salir. |
| La sala no existe | — | "La sala ya no existe", con Reintentar y Salir. |
| Sala llena (otra persona ya adentro) | si la conexión vieja lleva menos de 1,5 s callada | "Esa sala ya está llena". El mismo invitado (misma sesión) siempre entra. |
| El líder cierra la sala o pulsa "Finalizar juego" | — | Mensaje con el motivo. |
| Error grave del líder (navegador sin WebRTC, etc.) | — | Sale con el motivo. |
| Versión distinta | — | **No expulsa**: aviso "Versión distinta (tuya X, sala Y). Recarga la página" con los botones **🔄 Recargar** (recarga sin caché) y "Seguir igual". |

Cada salida muestra **el motivo en pantalla** y queda en "Copiar registro" ("— motivo: …").

### 2. Joystick fijo (solo celular): `config/interfaz.js` → `joystickFijo`
- La base está siempre visible en el mismo lugar: su centro queda al **16%** desde la izquierda y al **72%** de la altura. Mide el 30% del alto, entre 110 y 170 px.
- La dirección se mide **desde el centro de la base**, no desde donde empezó el toque. La zona de toque es 1,7 veces la base.
- La zona muerta es del 12%. Abajo = agacharse: hay que bajar más del 60% y más hacia abajo que hacia el lado. En diagonal se camina.
- Cada dedo se sigue por su identificador, así que joystick y botones funcionan a la vez. Un toque nuevo siempre toma el joystick.
- Si el sistema cancela el toque (llamada, notificación, cambiar de app), todo se suelta y nada queda pegado.
- Probado:
  - tocar a la derecha del centro: camina a la derecha;
  - jalar en diagonal abajo-derecha: camina, no se agacha;
  - jalar recto hacia abajo: se agacha;
  - cancelar el toque: se suelta.

### 3. Laptop/PC: textos del HUD más grandes (`config/interfaz.js`)
- `textoTramo.escalaLaptop`: de 1.0 a **1.4**.
- `textoRevivir.escalaLaptop`: **1.4** (nuevo).
- En celular no cambió nada (escalaCelular 2.0 y 1.0). Los cuadros de habilidades siguen esquivando estos textos.

### 4. Versus
- (En v1.00 el versus en línea todavía no existía. Desde v1.01 sí: ver sección 19).
- En celular, el versus local se oculta.

### 5. Textos pequeños en el menú: `config/interfaz.js` → `textosMenu`
| Botón | Texto |
|---|---|
| Niveles en solitario | "(sin internet)" |
| Niveles en pareja (solo PC) | "(2 jugadores en este equipo · sin internet)" |
| Versus en PC | "(2 jugadores en este equipo · sin internet)" |
| Versus en celular | "(en línea · próximamente)" |
| Jugar en línea | "(niveles en pareja · 2 dispositivos con internet)" |

En pantallas bajas (celular horizontal) el menú se compacta y todo cabe sin desplazar. Probado a 800×360 y 740×320.

### 6. Número de versión
- En `index.html`:
  - `VERSION_VISIBLE = '1.00'`
  - `VERSION_JUEGO = '2026.11.10-v' + VERSION_VISIBLE` (sirve para la caché).
- Regla: cada actualización sube 0.01 (1.01, 1.02…); un cambio grande sube a 1.10, 2.00, etc. Cada versión se anota en `CAMBIOS.md`.
- Dónde se ve:
  - esquina del menú de inicio;
  - pantalla de pausa;
  - panel de depuración y "Copiar registro";
  - sala en línea: "Versión: Bubu (líder) v1.00 · Dudu (invitado) v1.00", en rojo si no coinciden.

### Cómo probar
- **Dos dispositivos:** crear la sala en uno, entrar con el otro y jugar con internet inestable. Si algo corta, el aviso dice el motivo y "Copiar registro" lo guarda.
- **Celular:** el joystick está fijo abajo a la izquierda. Jalar a un lado camina aunque el dedo empiece fuera del centro.
- **Consola del invitado:** `EnLinea.simularCorte(13000)` muestra el aviso, reconecta solo y vuelve a la partida. Probado: volvió en ~14 s y Dudu siguió en el nivel.

**No se pudo probar:** dos dispositivos reales en redes distintas, datos móviles, el joystick con dedos de verdad en un celular real y el TURN.

## 19. Versus en línea (v1.01)

Versión **v1.01** (técnica `2026.11.10-v1.01`). Respaldo: etiqueta de git `respaldo-antes-versus-enlinea`. Misma arquitectura que la pareja en línea: **el líder (Bubu) calcula todo** y manda el estado; el invitado (Dudu) manda sus controles y dibuja. Las reglas del versus no cambiaron (al mejor de 3 rondas, mismo daño, misma arena).

### Cómo se juega
- **PC/laptop:** menú → **Versus** → "Local" (2 jugadores en este equipo, como antes) o "🌐 En línea".
- **Celular:** menú → **Versus** → va directo a "Versus en línea" (el local está oculto).
- También desde "Jugar en línea": en la sala, el líder elige **🤝 Niveles en pareja** o **⚔ Versus** (`RED_CONFIG.modos`). El invitado ve en su pantalla qué modo eligió el líder.
- Al terminar: el líder ve "¡X GANA!", el marcador y los botones **Revancha** (otro versus para los dos) y **Volver a la sala**. El invitado ve lo mismo y espera la elección.

### Qué se reutilizó y qué es nuevo
- **Reutilizado:** sala, código, reconexión, snapshots (ya llevaban `ronda`, `rondas` y `ganador`), efectos (los carteles "RONDA 2" y "¡K.O.!" viajan como cualquier efecto), controles del invitado, pausa con checks.
- **Nuevo:**
  - selector de modo en la sala;
  - el mensaje `modoSala` (el líder avisa el modo elegido);
  - "fin" con el ganador y el marcador;
  - pantalla de fin del invitado;
  - pantalla "Local o En línea" en PC.
- **Rival desconectado:** en versus, Dudu **no** queda "fuera" (eso le daría la ronda a Bubu).
  - Si el líder no recibe nada del rival durante **4 s** (`conexion.versusPausaSinRivalSegundos`), el combate **se pausa**.
  - El aviso de pausa se repite cada segundo, por si el primero se perdió en el corte.
  - Cuando el rival vuelve, los dos pulsan "Reanudar".

### Qué se probó (dos pestañas: líder en laptop 1280×800 e invitado en celular 800×360 táctil)
- Desde "Versus → En línea" en PC y "Versus" en celular, la sala se crea en modo versus. El líder cambia a pareja y vuelve a versus, y el invitado lo ve.
- El combate inicia en los dos dispositivos y el invitado camina con el joystick fijo.
- K.O. → "RONDA 2" y el marcador (un punto azul) en el celular → segundo K.O. → "¡Bubu GANA! Rondas: Bubu 2 · Dudu 0" en los dos.
- Revancha: ronda 1, marcador 0–0. "Volver a la sala": los dos vuelven a la sala.
- Corte de 7 s del invitado: pausa a los ~4,7 s, nadie gana la ronda y se reanuda con los dos checks.
- Corte de 16,5 s: pausa, reconexión automática (intento 1) y reanudación.
- El versus local en PC sigue igual.

**Nota:** en celular, el personaje que empieza a la derecha de la arena puede quedar detrás de los botones táctiles (son semitransparentes), igual que en pareja.

**No se pudo probar:** dos dispositivos reales en redes distintas, datos móviles y combates reales con dedos (los golpes del invitado se ven con el retraso del ping, igual que en pareja).

## 20. Daños nuevos, mejoras de daño en la tienda y versus con 500 de vida (v1.02)

Versión **v1.02** (técnica `2026.11.12-v1.02`). Respaldo: etiqueta `respaldo-antes-mejoras-tienda`. Todos los números están en `config/balance.js` (`habilidades`, `combos`, `mejoras` y `versus`).

### 1. Daños base (`BALANCE.habilidades` y `BALANCE.combos`)
| Habilidad | Antes | Ahora |
|---|---|---|
| H1 Cuchilla (lanzada, tecla 1) | 4 | **16** |
| H2 Espada (de cerca, tecla 2) | 10 | **22** (enemigo del nivel 1 en 4 golpes) |
| H3 Flash | 30 | **35** |
| H4 Onda de choque (área) | 80 | **70** (en el borde 40% = 28) |
| Corte volador (H1+H2) | 28 | **40** |
| Torbellino (H2+H3, área, 6 golpes) | 70 | **84** (14 por golpe) |
| Cataclismo (H3+H4, área) | 160 | **100** (con mejoras hasta 200) |

El usuario eligió: la espada de cerca (tecla 2) hace 22 y la cuchilla lanzada (tecla 1) hace 16. Las teclas no cambiaron. No cambiaron el maná, los enfriamientos, las áreas, la vida de los enemigos, los jefes ni las oleadas.

Golpes de espada para un enemigo normal (vida 70 × 1.15^(nivel−1)):
| Nivel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Vida | 70 | 81 | 93 | 106 | 122 | 141 | 162 | 186 | 214 | 246 |
| Base (22) | 4 | 4 | 5 | 5 | 6 | 7 | 8 | 9 | 10 | 12 |
| Mitad de mejoras (33) | 3 | 3 | 3 | 4 | 4 | 5 | 5 | 6 | 7 | 8 |
| Todas (44) | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 5 | 5 | 6 |

### 2. Tienda → pestaña "Mejoras" (`js/logica/mejoras.js`, `js/ui/tienda.js`, `BALANCE.mejoras`)
- Arriba de la tienda: pestañas **👕 Ropa** / **⚔ Mejoras** y el selector **Bubu / Dudu**.
- 7 mejoras (H1, H2, H3, H4, Corte volador, Torbellino, Cataclismo), **por personaje**, 5 niveles cada una. Cada nivel suma +20% del daño base: nivel 5 = base × 2. El área, la caída por distancia, el maná y los enfriamientos no cambian.
- Cada fila muestra el ícono, el nombre, el nivel (●●○○○), el daño actual → el siguiente, y "Comprar 🪙 precio". El botón se ve apagado si faltan monedas; al máximo dice "Máximo ✓".
- **Bloqueada** hasta completar el nivel 5 (`desbloqueaAlSuperar: 'isla-5'`): muestra "🔒 Se desbloquea al completar el nivel 5". La ropa funciona igual.
- **Guardado:** `Guardado.datos.mejoras = { bubu: [7 niveles], dudu: [...] }`, en la misma clave de siempre. Las partidas viejas se completan con ceros al cargar; no se borra nada.
- **Daño en juego:** `HABILIDADES.usar` y `COMBOS.intentar` multiplican el daño por las mejoras del jugador (`jugador.mejoras`). Los números flotantes muestran el daño real.
- **Pareja local:** Bubu usa las mejoras de Bubu y Dudu las de Dudu.
- **En línea:** al conectarse, el invitado manda las mejoras de su Dudu en el mensaje `version` (también al reconectarse). El líder las guarda en `EnLinea.mejorasInvitado`, las aplica al jugador 2 y calcula el daño con ellas. El líder nunca usa sus propias mejoras de Dudu para el invitado.

**Precios** (`precioBase × 1.5^(nivel−1)`, redondeado a 5):
| Mejora | N1 | N2 | N3 | N4 | N5 | Total |
|---|---|---|---|---|---|---|
| Cuchilla, Espada | 115 | 175 | 260 | 390 | 580 | 1520 c/u |
| Flash, Onda | 175 | 265 | 395 | 590 | 885 | 2310 c/u |
| Corte volador, Torbellino | 230 | 345 | 520 | 775 | 1165 | 3035 c/u |
| Cataclismo | 345 | 520 | 775 | 1165 | 1745 | 4550 |

Las 35 mejoras de un personaje cuestan 18 280 monedas.

### 3. Economía (calculada con `herramientas/simular_mejoras.js`)
Monedas por nivel del Mundo 1 (solitario, recogiendo todas): 1 por enemigo y por ave, más 60 de bono. En el nivel 10 se suman el Gigante (80) y unos 5 refuerzos.
| Nivel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Monedas | 193 | 227 | 262 | 303 | 342 | 352 | 358 | 402 | 408 | 434 | **3281** |

- **Rejugar un nivel da monedas otra vez** (enemigos y bono de 60). La derrota también guarda lo recogido.
- **Simulación** (todas las monedas solo en mejoras de un personaje, comprando la más barata posible): el nivel 5 da 7 mejoras al abrir la pestaña, y después 9, 10, 11, 13 y **14 de 35 al terminar el nivel 10**. Recogiendo el 85% de las monedas: 6 al abrir y 13 al final.
- El usuario eligió esta opción "intermedia". Las metas "4–6 al desbloquear" y "la mitad al nivel 10" no se pueden cumplir a la vez: los niveles 6–10 dan solo 1,5 veces lo de los niveles 1–5.
- **Ropa (sin cambios):** toda la ropa cuesta 3200 (2450 en conjuntos y 750 en cabeza), casi lo mismo que todo el Mundo 1. Se compra una vez para los dos personajes. Comprar ropa retrasa las mejoras; no rompe la economía.

### 4. Versus (`BALANCE.versus`)
- **500 de vida** por ronda (`versus.vida`; antes 100). El HUD muestra "500/500" y cabe en celular y en laptop.
- **Siempre daño base** (`versus.usarMejoras: false`).
- **Sin regeneración:** no caen corazones, no hay curación por tramo y no hay robo de vida.
- El versus multiplica todo el daño por **0.8** (`CONFIG.versus.multiplicadorDanio`, en `js/config.js`).

Golpes para ganar con 500 de vida:
| Habilidad | Daño real | Golpes |
|---|---|---|
| Cuchilla | 13 | 39 |
| Espada | 18 | 28 |
| Flash | 28 | 18 |
| Onda | 56 | 9 |
| Corte volador | 32 | 16 |
| Cataclismo | 80 | 7 |

Funciona igual en local y en línea, porque el líder crea los jugadores con 500 y lo manda en los snapshots.

### 5. Análisis: Cataclismo en el Espacio (sin cambios aplicados)
- El Espacio es un solo nivel con la vida del "nivel 12": enemigos de **326** y jefe de **3260** (5216 en pareja).
- Usan la misma fórmula: Cielo nivel 11 (283 / 2830) y Ciudad nivel 13 (375 / 3750).

Cataclismos para matar a un enemigo normal:
| | Vida | Base 100: centro / borde | Mejoras al máximo (200): centro / borde | Antes (160): centro / borde |
|---|---|---|---|---|
| Isla 1 | 70 | 1 / 2 | 1 / 1 | 1 / 2 |
| Isla 10 | 246 | 3 / 7 | 2 / 4 | 2 / 4 |
| Cielo | 283 | 3 / 8 | 2 / 4 | 2 / 5 |
| **Espacio** | **326** | **4 / 9** | **2 / 5** | **3 / 6** |
| Ciudad | 375 | 4 / 10 | 2 / 5 | 3 / 6 |

Causas:
- **La vida crece y el daño no:** en el Espacio, la vida es 4,65 veces la del nivel 1.
- **Solo el enemigo más cercano recibe el 100%.** Los demás reciben menos, hasta 40% en el borde.
- **Los magos (el enemigo principal del Espacio) se quedan a 220–380 px** y se teletransportan a 320–430 px si te acercas. El radio del Cataclismo es 260 px, así que casi siempre quedan en el borde o fuera.
- Con 20 s de enfriamiento, matar a uno puede llevar más de un minuto de Cataclismos.

En v1.02 no se cambió nada. El usuario eligió la propuesta A, que se aplicó en v1.03 (sección 21).

### 6. Monedas
Verificado: las monedas del suelo y del HUD **no tienen brillo** (sin `shadowBlur`, solo relleno y borde). Ya eran más grandes en celular (`CONFIG.interfaz.monedas.radioCelular: 13`, laptop 8). No se cambió.

### Cómo probar
- **Tienda bloqueada:** con una partida que no completó el nivel 5, "Tienda → 🔒 Mejoras" muestra el aviso, y la ropa funciona.
- **Tienda desbloqueada:** al completar el nivel 5 aparecen las 7 filas. Comprar la Espada de Bubu: ●○○○○, 26 → 31, y las monedas bajan 115.
- **Combate:** con esa mejora, la espada de Bubu marca "26" sobre el enemigo y la cuchilla "16".
- **Versus:** los dos tienen 500/500 y la espada marca 18, aunque haya mejoras compradas.
- **En línea:** el invitado con la Espada de Dudu al máximo pega 44. En el panel (F3) → "Copiar registro" aparece "Mejoras del invitado: …".

### Qué se probó
- Celular 800×360 y laptop 1280×800: tienda bloqueada y desbloqueada, compra, botón apagado sin monedas y "Máximo".
- Una partida guardada vieja, sin mejoras, se migra a ceros y conserva monedas y ropa.
- Daño en combate: 26 con la mejora y 16 de la cuchilla base.
- Pareja local: cada uno usa sus mejoras.
- Versus local y en línea: 500/500 en el líder y en el invitado, daño base y 500 en la ronda 2.
- Pareja en línea con dos pestañas reales (PeerJS): el líder recibió `0,5,0,0,0,0,0` y la espada de Dudu pegó 44, mientras la de Bubu (nivel 2) pegó 31.

**No se pudo probar:** dos dispositivos reales, ni partidas largas completas para ver cuántas monedas recoge de verdad una persona (la tabla supone que se recogen todas).

## 21. Cataclismo más ancho (v1.03)

Versión **v1.03** (técnica `2026.11.12-v1.03`). Respaldo: etiqueta `respaldo-antes-cataclismo-radio`. Es la propuesta A del análisis de la sección 20.5, elegida por el usuario.

### Qué cambió (`config/balance.js` → `combos`)
- **Radio del Cataclismo:** de 260 a **380 px**. Alcanza a los magos, que se quedan a 220–380 px.
- **Mínimo en el borde:** de 40% a **60%**, solo para el Cataclismo (`minimoArea: 0.6`). La Onda (H4) y el Torbellino siguen con el 40% general (`areaDanio.minimo`).
- El código pasa el mínimo propio al golpe de área: `BALANCE.factorArea(fraccion, minimo)` y `Golpe.minimoArea`.
- No cambiaron el daño (100, o 200 con mejoras), el maná, el enfriamiento ni la vida de los enemigos.

### Resultado (probado en el Espacio, enemigos de 326 de vida, en suelo plano)
| Distancia del enemigo | Daño base | Cataclismos | Con mejoras al máximo | Cataclismos |
|---|---|---|---|---|
| 40 px (el más cercano) | 100 | 4 | 200 | 2 |
| 250 px | 75 | 5 | 151 | 3 |
| 370 px (mago lejos) | 63 | 6 | 126 | 3 |
| 430 px | fuera | — | fuera | — |

Antes, el mago a 370 px no recibía daño (estaba fuera de los 260 px).

### Cómo probar
En el Espacio, lanzar el Cataclismo (H3+H4) con magos alrededor. Los que están a unos 4 cuerpos de distancia también reciben daño, con números de 60 o más.

**No se pudo probar:** una partida completa del Espacio jugada a mano.

## 22. Corte volador y Torbellino sin retroceso, monedas al doble (v1.04)

Versión **v1.04** (técnica `2026.11.12-v1.04`). Respaldo: etiqueta `respaldo-antes-sin-retroceso-combos`.

### 1. Corte volador y Torbellino: sin retroceso ni pausa (`config/balance.js` → `combos`)
**Por qué temblaban:** había dos causas, y cada golpe repetía las dos.
- **El empujón:** cada golpe reiniciaba un empujón de unos 60 px. El Torbellino golpea cada 0,125 s, así que el enemigo daba pasos atrás seguidos.
- **La pausa de impacto:** cada golpe congelaba todo el mundo entre 0,03 y 0,09 s. Con muchos golpes seguidos, el enemigo avanzaba a tirones.

**Arreglo:**
- Corte volador y Torbellino tienen ahora `retroceso: 0` y `aturdimiento: 0`:
  - `retroceso`: 1 = empujón normal, 0 = sin empujón.
  - `aturdimiento`: 1 = pausa de impacto normal, 0 = sin pausa.
- El enemigo (o el jefe) sigue caminando o atacando mientras recibe el daño, y su estado no se reinicia. Solo queda el destello rápido al recibir daño.
- Daño, área, maná, enfriamientos y efectos visuales iguales.
- El resto de habilidades no cambió: H1/H2 sin empujón como antes; H3, H4 y Cataclismo con empujón y pausa.
- Código: `Golpe`/`Proyectil` (`retroceso`, `aturdimiento`) → `info` → `Enemigo.recibirDanio` y `Jefe.recibirDanio` (sin empujón si es 0) y `Mundo.aplicarDanio` (sin pausa de impacto si es 0, solo contra enemigos).
- **Versus no cambió:** contra un jugador se usa el empuje de siempre (`empujeX/empujeY`) y la pausa de impacto normal. Probado: el Torbellino sigue empujando al rival (234 px/s) y pausando 3 cuadros.

**Medido** (5 enemigos en fila; 75 cuadros):
| Habilidad | Cuadros con pausa | Cuadros con empujón | Retroceso máximo por cuadro |
|---|---|---|---|
| Torbellino | 0 | 0 | 2,7 px (lo que caminan) |
| Corte volador | 0 | 0 | 1,2 px |
| Onda H4 (sin cambios) | 6 | 60 | 10,5 px |
| Flash H3 (sin cambios) | 15 | 90 | 10,6 px |

El jefe (Gigante) con Torbellino no tuvo ni empujón ni pausa.

**En línea** (dos pestañas reales; velocidad máxima de los enemigos que ve el invitado):
| Situación | Velocidad máxima |
|---|---|
| Solo caminando | 153 px/s |
| Torbellino | 126–235 px/s |
| Corte volador | 186 px/s |
| Onda (empuja, sin cambios) | 764 px/s |

Sin saltos con las dos habilidades.

### 2. Monedas al doble (`config/interfaz.js` → `monedas`)
- **Tamaño del dibujo:** `radioCelular: 26` (antes 13) y `radioLaptop: 16` (antes 8). El borde engrosa un poco con el tamaño.
- **Sin brillo**, sin sombras: solo relleno y borde.
- **Monedas del jefe (imán):** con el tamaño nuevo se dibujan siempre apoyadas sobre el suelo, sin hundirse. El imán funciona igual.
- **Área para recogerlas:** no depende del dibujo (`BALANCE.monedas.radioRecogida`: 45 en celular y 20 en laptop). No se cambió.
- **Contador del HUD:** la moneda de arriba no se agrandó (`monedas.hud: 13`, ahora en config). Va pareja con el número y, si se agranda, choca con los textos de al lado.
- Probado en celular 800×360 y laptop 1280×800:
  - monedas sueltas, 6 juntas y sobre una plataforma;
  - el parpadeo y que desaparecen a los 10 s;
  - 25 monedas de jefe con imán: se recogieron las 25.

### Cómo probar
- Usar Torbellino (H2+H3) o Corte volador (H1+H2) contra un grupo: los enemigos siguen caminando hacia ti mientras pierden vida, sin saltar hacia atrás.
- Las monedas caídas se ven el doble de grandes.

**No se pudo probar:** con dedos en un celular real ni en dos dispositivos reales.

## 23. H3 (Flash, el rayo) sin retroceso (v1.05)

Versión **v1.05** (técnica `2026.11.12-v1.05`). Respaldo: etiqueta `respaldo-antes-h3-sin-retroceso`.

### Qué cambió
- Se usa el mismo sistema que en la sección 22: H3 tiene `retroceso: 0` y `aturdimiento: 0` en `config/balance.js → habilidades`.
- Contra enemigos y jefes, H3 ya no empuja ni hace la pausa de impacto. El enemigo sigue caminando o atacando mientras pierde vida, con el destello rápido de siempre.
- El daño (35), el área, el maná (10), el enfriamiento (3 s) y el efecto del rayo no cambiaron.
- `aplicarBalance` copia `retroceso` y `aturdimiento` a `CONFIG.habilidades`, y `HABILIDADES.dash` los pasa al golpe.
- H1, H2, H4 y Cataclismo no se tocaron. Probado: H4 sigue empujando.
- **Versus no cambió:** contra un jugador se usan el empuje y la pausa de siempre. Probado: H3 empuja al rival a 342 px/s y pausa 4 cuadros.

### Medido: oleada grande (15 enemigos juntos, 4 lanzamientos de H3, navegador headless)
| | Laptop antes | Laptop después | Celular antes | Celular después |
|---|---|---|---|---|
| Tiempo de cuadro, promedio (simulación + dibujo) | 2,42 ms | 2,30 ms | 3,04 ms | 2,94 ms |
| Tiempo de cuadro, 95% de los cuadros | 3,6 ms | 3,5 ms | 3,6 ms | 4,2 ms |
| Cuadros con el mundo en pausa de impacto | **63 de 132** | **0** | **68 de 142** | **0** |
| Cuadros con algún enemigo empujado | 831 | 0 | 896 | 0 |
| Retroceso máximo de un enemigo por cuadro | 13,3 px | 2,6 px (camina) | 13,3 px | 2,3 px (camina) |
| Números de daño | 84 | 60 (1 por enemigo) | 88 | 60 |

- **Conclusión:** no había un problema de cálculo; los cuadros tardan unos 3 ms de los 16 ms disponibles.
- La sensación de "trabado" venía de la **pausa de impacto**: el mundo quedaba congelado casi la mitad del tiempo después de golpear a muchos a la vez. A eso se sumaban los empujones.
- Los picos sueltos (17–80 ms) aparecen antes y después y no dependen de H3: son del navegador de prueba.

**En línea** (dos pestañas reales; velocidad máxima de los enemigos que ve el invitado):
| Situación | Velocidad máxima |
|---|---|
| Solo caminando | 141 px/s |
| H3 | 161–274 px/s |
| H4 (empuja, sin cambios) | 738 px/s |

Sin saltos.

### Cómo probar
Usar H3 contra un grupo grande: los enemigos siguen avanzando mientras el rayo los atraviesa, sin saltar hacia atrás ni congelarse.

**No se pudo probar:** en un celular real con dedos ni en dos dispositivos reales.

## 24. Animación recuperada de H3, Corte volador y Torbellino (v1.06)

Versión **v1.06** (técnica `2026.11.12-v1.06`). Respaldo: etiqueta `respaldo-antes-recuperar-animacion`.

### Qué se había perdido
Comparado con git (`git diff 67abd90 c4a3b83`): en v1.04 y v1.05 **no se borró ningún dibujo**. Lo que se perdió fue un efecto indirecto de quitar la pausa de impacto:
- Esa pausa congelaba todo el mundo un instante en cada golpe, y durante ese instante se seguían viendo la pose del personaje, el rayo o el corte, y el enemigo en blanco.
- Sin la pausa, todo eso pasaba muy rápido. Con 5 enemigos en fila:
  - **H3:** el rayo se veía unos 30 cuadros (0,5 s) y pasó a unos 10 (0,17 s).
  - **Destello blanco del enemigo:** de 26 cuadros a 6 con H3, de 16 a 6 con el Corte volador, y de 30 a 18 con el Torbellino.
  - **Corte volador:** la pose de la espada y el corte pasaban más rápido sobre los enemigos.

### Qué se hizo (`config/balance.js` → `animacionGolpe`)
- **La pausa la hace solo el que ataca** (`pausaAtacante: 1`): el personaje y su golpe, o el corte volador, esperan lo mismo que antes en cada golpe. Los enemigos no se frenan ni se mueven de su sitio.
  - El personaje solo espera mientras hace la habilidad, cuando no le pueden pegar.
- **Destello del enemigo** (`destelloLargo: 1`): el enemigo queda blanco el mismo tiempo que antes, sin cambiar su posición ni su estado.
- **Sin reinicio en bucle** (`repetirDestello: 0.15`): un golpe repetido antes de 0,15 s no reinicia el destello.
- Solo se aplica a los golpes con `aturdimiento: 0` (H3, Corte volador, Torbellino). H1, H2, H4 y Cataclismo no cambiaron.
- No se agregó ningún efecto nuevo: partículas y números siguen dentro del límite de efectos (calidad automática).
- Código: `Mundo.animarGolpeSinPausa` y el paso `Mundo.actualizar` (`pausaGolpe` del jugador, del golpe y del proyectil); `Golpe` y `Proyectil` pasan `origen` en `info`.
- Daño, área, maná y enfriamientos iguales. **Versus igual:** contra un jugador se usa la pausa de impacto de siempre.

### Medido (5 enemigos en fila, 48 cuadros seguidos; cuadros con el enemigo en blanco)
| Habilidad | v1.03 (con empujón y pausa) | v1.05 | v1.06 |
|---|---|---|---|
| H3 | 26 | 6 | 22 |
| Corte volador | 16 | 6 | 18 |
| Torbellino | 30 | 18 | 28 |

- Tiras de cuadros comparadas a la vista: el rayo de H3 dura otra vez hasta el cuadro 28, el corte recorre lo mismo y la espada se ve el mismo tiempo, y el Torbellino se ve igual.
- Con 15 enemigos juntos (H3, Corte, Torbellino): 0 cuadros con el mundo en pausa, 0 empujones, y los enemigos solo se mueven lo que caminan (2,7 px por cuadro). H4 sigue empujando.
- Versus: H3 deja a Dudu en 472/500, con 4 cuadros de pausa y empuje de 342 px/s, igual que antes.
- En línea (dos pestañas reales): el invitado ve el destello blanco de los enemigos. Velocidad máxima de los enemigos: caminando 166 px/s, H3 157, Corte 232, Torbellino 330, H4 (empuja) 774.

### Cómo probar
Usar H3, Corte volador (H1+H2) y Torbellino (H2+H3) contra un grupo: se ve el rayo, el corte o el giro completos y los enemigos se ponen blancos, pero siguen caminando hacia ti sin saltar hacia atrás.

**No se pudo probar:** en un celular real con dedos ni en dos dispositivos reales.

## 25. Tarea larga de noviembre (v1.07 en adelante): auditoría y esferas de maná

Respaldo antes de empezar: etiqueta `respaldo-antes-esferas-mana`. Cada fase se publicó por separado (commit y push), para poder volver atrás.

### Fase 0: auditoría (cómo estaba el juego en v1.06)
- **Mundos y niveles:**
  - **Isla Flotante:** 10 niveles. Tramos por nivel: 7, 8, 9, 10, 11, 11, 11, 12, 12 y 10. Cada tramo tiene 3 oleadas; la base es 3, 4 y 7 enemigos, multiplicada por `1 + 0,12 × (tramo − 1) + 0,06 × (nivel − 1)`. El jefe está **solo en el nivel 10**: El Gigante, con vida fija de 1700 (×1,6 en pareja).
  - **Cielo, Espacio y Ciudad:** **1 nivel cada uno**, del estilo viejo: 3 oleadas por grupos, sin tramos. Tienen jefe propio (Arquero Maestro, Mago Cósmico y Ninja Sombra), con 10 veces la vida de su enemigo: niveles de vida 11, 12 y 13, o sea enemigos de 283, 326 y 375 y jefes de 2830, 3260 y 3750.
  - **No existía un 5.º mundo.**
- **Pestaña "Mejoras":** existe desde **v1.02**. Tiene 7 mejoras de daño por personaje (H1–H4 y los 3 combos), 5 niveles cada una con +20% por nivel, y se abre al superar el nivel 5 de la Isla.
- **Corazones, curación y maná:**
  - **Corazones:** 1 cada 18 s (2 en pareja), cada uno curaba 30% de la vida y duraba 12 s, parpadeando los últimos 3 s.
  - **Curación por tramo** (`curaPorTramo`): 40% de la vida máxima al limpiar cada tramo.
  - **Maná:** se recupera 5 por segundo, más 2 por cada golpe acertado; se empieza con 50 de 100.
- **Daño de los enemigos:** era **fijo en todos los niveles**.
  - Normales: normal 4, arquero 3, mago 4, ninja 4 (su shuriken hace 70%, o sea 3), ave 4 y espadachín 5.
  - Jefes: Gigante 9, 8 y 11 (puño, pisotón y embestida); Arquero Maestro 7 y 9; Mago Cósmico 6 y 11; Ninja Sombra 9 y 4.
- **Mundos encadenados:** sí. Cada nivel se abre al superar el anterior, y el Mundo 2 se abre al terminar el nivel 10 de la Isla.

### Fase 1: esferas de maná en lugar de corazones (v1.07)
- **Ya no caen corazones de curación.** Siguen en `BALANCE.corazones`, con `activo: false`, por si algún día se quieren volver a usar.
- **No cambian** el contador "Revivir ♥♥" del HUD (es el sistema de revivir) ni la curación por tramo (40%).
- **Esferas de maná** (`BALANCE.esferasMana`):
  - Caen cada 12 s: 1 en solitario y 2 en pareja.
  - Cada una da +20 de maná, sin pasar del máximo.
  - Duran 12 s en el suelo y parpadean los últimos 3 s.
  - **Con un jefe vivo:** 2 cada 12 s en solitario y 3 en pareja (`esferasMana.jefe`).
  - En versus no caen.
- **Dibujo:** círculo azul con borde y un pequeño reflejo, sin brillo ni sombras. El tamaño está en `config/interfaz.js` → `esferasMana`: radio 22 en celular y 15 en laptop.
- **Recogida:** con el mismo alcance que las monedas (más amplio en celular y en línea). Solo la toma un jugador que no tenga el maná lleno.
- **Al tomarla:** aparece el texto "+20 maná" y un anillo azul corto (evento `mana`).
- **En línea:** las esferas viajan en la misma lista que antes usaban los corazones (`m.corazones`). El líder decide dónde caen y quién las toma, y el invitado las ve interpoladas.
- **Probado** (laptop y celular): caen 1, 2 o 2 (solitario, pareja y jefe), y se recogen (maná de 10 a 30). En versus caen 0. Sin tomarla, una esfera dura 12 s. No hubo errores.

### Fase 2: robo de vida (v1.08)
- **Qué es:** una habilidad de fondo, siempre activa, sin botón. Se configura en `BALANCE.roboVida`.
- **Con qué funciona:** se aplica al daño de **H1, H2, H3 y H4**. Los combos (Corte volador, Torbellino y Cataclismo) **no** roban vida.
- **Cómo se reconoce:** `HABILIDADES.usar` marca con `habilidad` los golpes y proyectiles que crea cada habilidad (la Onda también si cae en picada). Los combos no se marcan.
- **Cuánto cura:**
  - Se calcula sobre el daño **realmente hecho**: si el enemigo tenía 5 de vida, se roba sobre 5.
  - **Tope por uso:** 15% de la vida máxima (`topePorUso: 0.15`), sumando todo lo que golpea esa habilidad (útil en H3 y H4).
  - Nunca pasa de la vida máxima.
- **Niveles:** 3% gratis desde el principio. En la tienda (pestaña Mejoras, por personaje) hay 4 compras: **5%, 8%, 10% y 15%**.
- **Número verde:** un "+N" sobre el personaje. Los que llegan dentro de 0,4 s se juntan en uno (`juntarMs`), usando el mismo sistema que junta los números de daño. Las fracciones se acumulan hasta llegar a 1.
- **En línea:** el líder calcula la curación. El nivel de robo de vida del invitado viaja con sus mejoras de daño: es la 8.ª mejora de la lista. Los guardados viejos quedan en 0, o sea 3%.
- **Versus:** botón "🩸 Robo de vida: Sí/No" antes de empezar. En PC aparece en la elección de personajes; en línea, el líder lo ve en la sala. Viene activado y roba un **10% fijo** del daño con H1–H4, sin mejoras (`roboVida.versus`). La elección se guarda en el equipo (`Guardado.datos.versusRoboVida`).
- **Precios:**
  - Robo de vida: **100, 175, 275 y 400** (950 en total).
  - Las mejoras de daño crecen ×1,4 por nivel en lugar de ×1,5 (`crecimientoPrecio`).
  - Precios totales para llegar al máximo: H1 y H2 1255 cada una, H3 y H4 1915, Corte volador y Torbellino 2515, y Cataclismo 3775.
- **Economía:** calculada con `herramientas/simular_mejoras.js`, contando las monedas del Mundo 1 en un solo personaje y comprando siempre lo más barato.

  | Al terminar el nivel | 5 | 6 | 7 | 8 | 9 | 10 |
  |---|---|---|---|---|---|---|
  | Mejoras compradas (100% de las monedas) | 8 | 10 | 11 | 13 | 14 | **16 de 39** |
  | Mejoras compradas (85% de las monedas) | 7 | 9 | 10 | 11 | 13 | 14 |

  Antes eran 14 de 35 (40%); ahora son 16 de 39 (41%). Llegar justo a la mitad (unas 20) pediría bajar todos los precios un 30%: queda como propuesta, no se aplicó.
- **Probado:**
  - Espada (22 de daño): cura 0,66 con 3% y 3,3 con 15%.
  - H3 contra 5 enemigos (175 de daño): cura exactamente 15, el tope.
  - H4 contra 5 enemigos: cura 15.
  - Torbellino: cura 0.
  - Golpe de 22 a un enemigo con 5 de vida: cura 0,75.
  - Con la vida casi llena, no pasa de 100.
  - Versus con robo: cura 1,8 por 18 de daño. Versus sin robo: cura 0.
  - Tienda en celular: la fila "Robo de vida" muestra 5% → 8% y el precio.
  - Sin errores.

### Fase 3: el daño de los enemigos sube con cada tramo (v1.09)
- **Fórmula** (`BALANCE.danioPorTramo`): daño = daño base + `porTramo` × (tramo − 1), sin pasar del tope.
  - `porTramo` va según el número de nivel dentro del mundo: **+1** en los niveles 1–3, **+2** en los 4–7 y **+3** en los 8–10.
  - Sube dentro del nivel y vuelve a la base al empezar el siguiente.
  - Durante la pelea con el jefe se usa el último tramo.
- **Topes:** **20 por golpe** para los enemigos comunes (refuerzos y aves incluidos) y **25** para los jefes (`tope` y `topeJefe`). Así ningún golpe pasa del 25% de la vida del jugador (100).
- **Código:** `Mundo.danioEnemigo`, llamado desde `aplicarDanio` cuando un enemigo golpea a un jugador. El versus no pasa por ahí.
- No cambian la vida de los enemigos, el maná, los enfriamientos ni las monedas.
- **Isla, enemigo normal** (base 4): daño en el primer tramo → en el último tramo.

  | Nivel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | Tramos | 7 | 8 | 9 | 10 | 11 | 11 | 11 | 12 | 12 | 10 |
  | Último tramo (sin tope) | 10 | 11 | 12 | 22 | 24 | 24 | 24 | 37 | 37 | 31 |
  | Último tramo (con tope) | 10 | 11 | 12 | **20** | **20** | **20** | **20** | **20** | **20** | **20** |

  - Desde el nivel 4, el último tramo llega al tope de 20.
  - El Gigante (embestida de 11) pega como máximo 25.
  - Los demás mundos se ven en la Fase 4 (sección 26).
- **Probado:**
  - En el nivel 1, el enemigo normal pega 4 en el tramo 1 y 10 en el tramo 7.
  - En el nivel 4, 8 en el tramo 3 y 20 en el tramo 10.
  - La embestida del Gigante en el nivel 10, tramo 10, pega 25.
  - En versus, la espada sigue haciendo 18.

## 26. Diez niveles por mundo y Mundo 5 "Jungla Encantada" (v1.10)

Respaldo: etiqueta `respaldo-antes-diez-niveles`.

### Qué cambió
- **50 niveles:** cada mundo tiene 10 niveles, armados igual que la Isla.
  - Tramos por nivel: 7, 8, 9, 10, 11, 11, 11, 12, 12 y 10.
  - Cada tramo tiene 3 oleadas, la curación del 40% al limpiarlo, monedas por enemigo y 60 de bono al terminar.
  - El jefe sale en el **nivel 10**, como en la Isla.
  - Ids: `cielo-1` … `cielo-10`, `espacio-1…10`, `ciudad-1…10` y `jungla-1…10`.
  - Código: `js/logica/niveles_mundos.js` (nuevo). La Isla sigue en `niveles_isla.js` y no cambió.
- **Datos de cada mundo** (`config/balance.js` → `BALANCE.mundos`):
  - `niveles`: tramos de cada nivel y el jefe.
  - `vida`: vida del enemigo en el nivel 1 y en el nivel 10.
  - `danioExtra`: daño que se suma a cada golpe enemigo desde el tramo 1.
  - `distanciaExtra`: arqueros o magos de más por tramo.
  - `tiposDesde` y `pesos`: qué enemigos salen y con qué frecuencia.
  - `colores`: color propio de cada tipo de enemigo.
- **Jefe en cada nivel:** para que un nivel tenga jefe, basta con poner `jefe: '<tipo>'` en su línea.
- **Jefes:**
  - Isla: Gigante.
  - Cielo: Arquero Maestro.
  - Espacio: Mago Cósmico.
  - Ciudad: Ninja Sombra.
  - Jungla: **Rey de la Jungla** (nuevo; `BALANCE.jefeJungla`). Pelea como el Gigante, pero es verde, tiene una corona de hojas y pega un poco más (puño 10, pisotón 9, embestida 12).
- **Mundo 5, Jungla Encantada** (`js/dibujo/fondo_jungla.js`, nuevo): bosque oscuro con siluetas de árboles gigantes, plantas de hojas grandes que se mecen, luciérnagas, neblina, hongos de colores, raíces y plataformas de tronco con lianas.
  - Todo dibujado por código y sin brillos.
  - Enemigos stickman con colores propios: naranja, rojo, lima, lila y violeta.
- **Carga:** el fondo de la Jungla **no** se baja al abrir el juego. `CARGA_MUNDOS` lo pide en segundo plano 4 s después de cargar, o al empezar un nivel de la Jungla, también en el invitado. Mientras no llega se ve el fondo de la Isla.
- **Mundos encadenados:** el mundo siguiente se abre al terminar el nivel 10 del anterior. El selector muestra 5 mundos, con un candado y el aviso "Termina el Mundo N".
- **Guardados viejos** (`PROGRESO.migrar`, llamado desde `Guardado.cargar`): si ya se había superado el nivel único de Cielo, Espacio o Ciudad, se marcan superados sus 10 niveles nuevos. No se borra nada.
- **Mejoras en los fondos:** la decoración de Cielo y Espacio (columnas, antenas, brillos y cráteres) ahora se repite en los niveles largos. Antes llegaba solo hasta 4700 px.
- **En línea:** el líder elige mundo y nivel. El invitado arma el mismo nivel, con los mismos colores y el mismo fondo.

### Vida del enemigo normal y del jefe

| Mundo | N1 | N2 | N3 | N4 | N5 | N6 | N7 | N8 | N9 | N10 | Jefe (N10) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Isla | 70 | 81 | 93 | 106 | 122 | 141 | 162 | 186 | 214 | 246 | 1700 (fijo, como antes) |
| Cielo | 110 | 122 | 135 | 150 | 167 | 185 | 205 | 228 | 252 | 280 | 2800 |
| Espacio | 150 | 163 | 178 | 193 | 210 | 229 | 249 | 270 | 294 | 320 | 3200 |
| Ciudad | 190 | 204 | 219 | 235 | 252 | 271 | 291 | 312 | 335 | 360 | 3600 |
| Jungla | 230 | 245 | 260 | 277 | 294 | 313 | 333 | 354 | 376 | 400 | 4000 |

El jefe tiene 10 veces la vida del enemigo de su nivel (en pareja, ×1,6). Cada mundo empieza 40 puntos por encima del anterior y termina entre 34 y 40 más arriba.

### Daño de un enemigo normal: primer tramo → último tramo (tope 20)

| Mundo | N1 | N2 | N3 | N4 … N10 |
|---|---|---|---|---|
| Isla (+0) | 4→10 | 4→11 | 4→12 | 4→20 |
| Cielo (+1) | 5→11 | 5→12 | 5→13 | 5→20 |
| Espacio (+2) | 6→12 | 6→13 | 6→14 | 6→20 |
| Ciudad (+3) | 7→13 | 7→14 | 7→15 | 7→20 |
| Jungla (+4) | 8→14 | 8→15 | 8→16 | 8→20 |

### Probado
- Hay 50 niveles en orden.
- Guardado viejo con la Isla completa y el "cielo" viejo superado:
  - Los niveles superados pasan de 11 a 21.
  - El Espacio 1 queda abierto y el Espacio 2 cerrado.
  - Ciudad y Jungla quedan con candado.
  - Las mejoras se mantienen.
- La Jungla 1 tiene enemigos con 230 de vida y colores propios.
- La Jungla 10 tiene al Rey de la Jungla con 4000 de vida.
- El fondo de la Jungla llega solo, en segundo plano.
- Capturas del fondo, del jefe y del selector, sin errores.

## 27. Calibración general con números (v1.11)

### Herramientas (nuevas; no cambian el juego)
- `node herramientas/calibrar.js`: tablas de golpes de H1, Cataclismos y monedas, con los números reales de `config/balance.js` y los 50 niveles.
- `herramientas/calibrar_bot.js`: en la consola del juego, `calibrarNivel('cielo-5', { robo: 4, mejoras: 2 })`. Juega un nivel completo con el "jugador promedio" de `simular_niveles.js` y la lógica real (esferas, robo, daño por tramo, curación por tramo). Devuelve si ganó, el daño recibido, lo curado, la vida más baja y el % de tiempo con H3 lista pero sin maná.
- **Mejoras usadas en la simulación de cada nivel:** las que alcanza a comprar el jugador según la tabla de monedas.

### Ajustes aplicados (pequeños y seguros)
1. **Tope relativo del daño por tramo** (`BALANCE.danioPorTramo.topeFactor: 1.5`): un golpe nunca pasa de 1,5 veces su daño de base, contando el extra del mundo. Siguen también los topes de 20 y 25.
   - **Motivo:** con el tope de 20, el bot (que ganaba los niveles 1–5 de la Isla en v1.06) perdía todos los niveles desde el 3. Con un tope fijo de 8 también perdía casi todo.
   - Con 1,5 gana parecido a v1.06.
   - Ahora el enemigo normal de la Isla pega 4 → 6, y la embestida del Gigante 11 → 17.
2. **Daño extra por mundo:** Cielo +1, Espacio +1 (antes 2), Ciudad +2 (antes 3) y Jungla +2 (antes 4). Con +4, el bot perdía los niveles 9 y 10 de la Jungla aun con todas las mejoras.
3. **Esfera de maná: 25** (antes 20; el pedido era entre 20 y 30). La regeneración natural sigue en **5 por segundo**.

### Resultados (bot, 3 partidas por nivel; "ganadas/partidas")
**Isla, robo 3% (sin comprar)** — N1 a N10: 3, 2, 2, 3, 3, 1, 1, 1, 2 y 0 de 3. En v1.06, con corazones y sin daño por tramo: 3, 3, 3, 3, 3, 1, 2, 1, 0 y 1.

**Con robo de vida al 15%** (en la tienda es lo más barato: al final de la Isla ya se tiene):

| Mundo | Ganadas (N1…N10) | Vida más baja (prom.) | Minutos |
|---|---|---|---|
| Isla | 3 3 2 3 3 3 2 3 3 3 | 55–91 | 3–10 |
| Cielo | 3 2 3 3 3 2 3 2 2 3 | 48–84 | 4–10 |
| Espacio | 3 3 3 2 3 2 3 3 3 2 | 41–87 | 4–10 |
| Ciudad (2 partidas) | 2 2 2 2 2 0 2 0 2 1 | 0–80 | 4–12 |
| Jungla (2 partidas) | 2 2 2 1 2 2 2 1 2 2 | 39–84 | 4–12 |

- **Maná:** la H3 queda "lista pero sin maná" entre el **1% y el 11%** del tiempo (promedio ~4%). El bot usa H3 casi siempre que puede y aun así gasta mucho en combos. Con esferas de 20, 25 o 30 el promedio fue 4,4%, 4,1% y 3,6%: casi no cambia, porque el maná se gasta sobre todo en combos.
- **Supervivencia:**
  - Con robo al 15%, el robo **cura casi todo el daño recibido** (por ejemplo, en Cielo 10 recibió 1334 y se curó 1332). El robo pasa a ser la principal fuente de vida; la curación por tramo casi no se usa porque la vida ya está llena.
  - Con robo al 3%, los mundos 2 a 5 son casi imposibles para el bot a partir de su nivel 5 (Cielo: 0 de 3 en los niveles 5 a 10).

### Tablas
**Golpes de H1 (16) para un enemigo normal** — mejoras al 0% / 50% / 100% (⚠ = más de 8 golpes con la mitad):

| Mundo | N1 | N2 | N3 | N4 | N5 | N6 | N7 | N8 | N9 | N10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Isla | 5/3/3 | 6/4/3 | 6/4/3 | 7/5/4 | 8/6/4 | 9/6/5 | 11/7/6 | 12/8/6 | 14/9/7 ⚠ | 16/11/8 ⚠ |
| Cielo | 7/5/4 | 8/6/4 | 9/6/5 | 10/7/5 | 11/7/6 | 12/8/6 | 13/9/7 ⚠ | 15/10/8 ⚠ | 16/11/8 ⚠ | 18/12/9 ⚠ |
| Espacio | 10/7/5 | 11/7/6 | 12/8/6 | 13/9/7 ⚠ | 14/9/7 ⚠ | 15/10/8 ⚠ | 16/11/8 ⚠ | 17/12/9 ⚠ | 19/13/10 ⚠ | 20/14/10 ⚠ |
| Ciudad | 12/8/6 | 13/9/7 ⚠ | 14/10/7 ⚠ | 15/10/8 ⚠ | 16/11/8 ⚠ | 17/12/9 ⚠ | 19/13/10 ⚠ | 20/13/10 ⚠ | 21/14/11 ⚠ | 23/15/12 ⚠ |
| Jungla | 15/10/8 ⚠ | 16/11/8 ⚠ | 17/11/9 ⚠ | 18/12/9 ⚠ | 19/13/10 ⚠ | 20/14/10 ⚠ | 21/14/11 ⚠ | 23/15/12 ⚠ | 24/16/12 ⚠ | 25/17/13 ⚠ |

**Cataclismos para un enemigo normal** — centro/borde sin mejoras · centro/borde con todas:

| Mundo | N1 | N5 | N10 |
|---|---|---|---|
| Isla | 1/2 · 1/1 | 2/3 · 1/2 | 3/5 · 2/3 |
| Cielo | 2/2 · 1/1 | 2/3 · 1/2 | 3/5 · 2/3 |
| Espacio | 2/3 · 1/2 | 3/4 · 2/2 | 4/6 · 2/3 |
| Ciudad | 2/4 · 1/2 | 3/5 · 2/3 | 4/6 · 2/3 |
| Jungla | 3/4 · 2/2 | 3/5 · 2/3 | 4/7 · 2/4 |

**Mejoras compradas al terminar cada nivel** (un personaje, todas las monedas, siempre la más barata; hay 39, que cuestan 16095 en total):

| Mundo | N1 | N5 | N10 | Monedas del mundo |
|---|---|---|---|---|
| Isla | 0 | 8 | 16 | 3281 |
| Cielo | 16 | 20 | 25 | 3291 |
| Espacio | 25 | 28 | 31 | 3301 |
| Ciudad | 32 | 33 | 36 | 3311 |
| Jungla | 36 | 37 | 39 (todo) | 3321 |

### Propuestas que NO se aplicaron (cambian mucho el juego)
1. **Golpes de H1** (**aplicada en v1.13**, sección 29): 32 de los 50 niveles piden más de 8 golpes con la mitad de las mejoras. Propuesta: bajar la vida de los mundos 2 a 5 (`BALANCE.mundos[].vida`) a Cielo 100→240, Espacio 130→270, Ciudad 160→300 y Jungla 190→330. Con las mejoras que alcanza a comprar el jugador quedarían unos 9 a 10 golpes al final de cada mundo. La Isla 9 y 10 ya pedían 9 y 11 golpes desde v1.02.
2. **Robo de vida al 15%** (**aplicada en v1.14**, sección 30): es muy fuerte, porque cura casi todo el daño. Propuesta: máximo 10% (porcentajes 3, 5, 7, 8, 10) o tope por uso de 10 en lugar de 15.
3. **Economía:** al final del Mundo 1 se tiene el 41% de las mejoras (16 de 39). Para llegar justo a la mitad habría que bajar todos los precios un 30%.
4. **Jefe por nivel:** hoy cada mundo tiene jefe solo en el nivel 10, como la Isla. Si se quiere un jefe en otros niveles, basta con `jefe: '<tipo>'` en esa línea de `BALANCE.mundos`.

## 28. Pruebas de cierre (v1.12)

Hechas con navegador automático en tamaño celular horizontal (800×360, táctil) y laptop (1280×800).

### Qué se probó
- **Esferas de maná:** caen y se recogen en celular y laptop. Probado en solitario, pareja y contra el jefe; en versus no caen. Captura: esfera azul junto a Bubu.
- **Robo de vida:**
  - El número verde "+15" aparece sobre Bubu al usar la Onda contra 4 enemigos (tope 15 por uso).
  - Valores revisados: H2, H3, H4, Torbellino (sin robo), daño sobrante al matar y vida llena.
- **Tienda:** en celular, la fila "🩸 Robo de vida" muestra 5% → 8% y su precio. Al comprar se guarda.
- **Selector de mundos:** 5 mundos, con candado y "Termina el Mundo N". Un guardado viejo pasa a los mundos nuevos sin perder nada.
- **Un nivel completo de cada mundo** (simulación acelerada con el bot, `herramientas/calibrar_bot.js`): los 50 niveles, con victorias en todos los mundos (sección 27).
- **Versus local:**
  - El botón "🩸 Robo de vida: Sí/No" cambia la opción y la recuerda.
  - Al jugar con "No", la pelea empieza sin robo.
  - Con "Sí", la espada roba 10% (1,8 por 18 de daño).
- **Sala en línea**, con el líder en laptop y el invitado en celular, con conexión real por PeerJS:
  - El líder recibe las mejoras del invitado, incluido su robo de vida: nivel 2 = 8%.
  - En la Jungla 1, el invitado ve el fondo de la Jungla (cargado aparte), los colores propios de los enemigos y las 2 esferas.
  - Al invitado le llegan los "+N" verdes de su robo de vida.
  - El contador "Revivir ♥♥" sigue igual.
  - Versus en línea con el robo desactivado por el líder: la pelea empieza sin robo y sin esferas.
  - Sin errores en ninguna de las dos pestañas.

### No se pudo probar
- Con dedos en un celular real ni en dos dispositivos reales.
- Una partida completa jugada a mano en cada mundo: se usó la simulación acelerada.
- La dificultad real para una persona: el bot es más torpe que una persona, así que sus números son orientativos.

## 29. Menos vida en los mundos 2 a 5 (v1.13)

Respaldo: etiqueta `respaldo-antes-vida-mundos`. Es la propuesta 1 de la sección 27, elegida por el usuario. Solo cambia `BALANCE.mundos[].vida`. La Isla, el daño, el maná, las monedas y el versus no cambian.

| Mundo | Antes (N1→N10) | Ahora (N1→N10) | Jefe antes → ahora |
|---|---|---|---|
| Cielo | 110→280 | **100→240** | 2800 → **2400** |
| Espacio | 150→320 | **130→270** | 3200 → **2700** |
| Ciudad | 190→360 | **160→300** | 3600 → **3000** |
| Jungla | 230→400 | **190→330** | 4000 → **3300** |

- Cada mundo sigue empezando más fuerte que el anterior: 70, 100, 130, 160 y 190.
- **Vida por nivel:**
  - Cielo: 100 110 121 134 148 163 179 198 218 240.
  - Espacio: 130 141 153 166 180 195 212 230 249 270.
  - Ciudad: 160 172 184 197 212 227 243 261 280 300.
  - Jungla: 190 202 215 228 243 258 275 292 310 330.
- **Golpes de H1 al final de cada mundo**, con las mejoras que alcanza a comprar el jugador (tabla de monedas de la sección 27):

  | Mundo | Daño de H1 | Golpes |
  |---|---|---|
  | Cielo | 26 | 10 |
  | Espacio | 29 | 10 |
  | Ciudad | 31 | 10 |
  | Jungla | 32 | 11 |

  Antes eran 11 a 13.
- **Golpes de H1 con la mitad de las mejoras** (`node herramientas/calibrar.js golpes`): 26 niveles pasan de 8 golpes (antes 32). Los primeros niveles de cada mundo quedan en 5 a 8.
- **Bot** (robo de vida al 15%, mejoras según las monedas):

  | Mundo | N1 | N5 | N10 |
  |---|---|---|---|
  | Cielo | 3 de 3 | 3 de 3 | 3 de 3 |
  | Espacio | 3 de 3 | 3 de 3 | 3 de 3 |
  | Ciudad | 2 de 2 | 2 de 2 | **0 de 2** |
  | Jungla | 2 de 2 | 2 de 2 | 2 de 2 |

  El jefe de la Ciudad (Ninja Sombra, muy rápido) le cuesta al bot: antes de bajar la vida ganaba 1 de 2.

## 30. Robo de vida con máximo de 10% (v1.14)

Respaldo: etiqueta `respaldo-antes-robo-10`. Es la propuesta 2 de la sección 27, elegida por el usuario.

### Qué cambió
- `BALANCE.roboVida.porcentajes`: **3% (gratis), 5%, 7%, 8% y 10%**. Antes eran 3, 5, 8, 10 y 15.
- **Sin cambios:**
  - el tope por uso (15 de vida);
  - los precios (100, 175, 275 y 400);
  - el versus, que ya era fijo en 10%;
  - las mejoras ya compradas, que se mantienen: quien tenía la 4.ª compra ahora roba 10%.
- La tienda muestra los nuevos porcentajes sola, porque los lee de la configuración.

### Medido con el bot (robo de vida al máximo, mejoras según las monedas, 3 partidas)

| Nivel | Ganadas | Vida más baja |
|---|---|---|
| Isla 5 | 3 de 3 | 83 |
| Isla 8 | 3 de 3 | 82 |
| Isla 10 | 3 de 3 | 80 |
| Cielo 5 | 3 de 3 | 83 |
| Cielo 8 | 2 de 3 | 28 |
| Cielo 10 | 2 de 3 | 51 |

**Hallazgo:** bajar de 15% a 10% cambia poco.
- El jugador hace mucho más daño del que recibe, así que hasta un 10% alcanza para curarse casi todo entre golpe y golpe: el robo cubrió entre el 92% y el 99% del daño recibido.
- También se probó el tope por uso, sin aplicarlo:

  | Tope por uso | Isla 8 | Cielo 8 | Espacio 10 |
  |---|---|---|---|
  | 15 | 3 de 3 | 2 de 3 | 1 de 3 |
  | 10 | 3 de 3 | 2 de 3 | 1 de 3 |
  | 5 | 3 de 3 | 1 de 3 | 1 de 3 |

  Con tope 5, lo curado baja a un 86–98% del daño recibido.

**Si se quiere que el robo pese menos**, lo que más cambia el resultado es bajar `topePorUso` (por ejemplo a 0,05) o los porcentajes de abajo. No se aplicó.

## 31. Enemigos que atacan de verdad y más rápidos (v1.15)

Respaldo: etiqueta `respaldo-antes-enemigos-rapidos`. Tarea larga de 6 fases (v1.15 en adelante). No cambia la vida de los enemigos ni el daño de cada golpe. Números en `config/balance.js` → `BALANCE.comportamiento`.

### Qué cambió
- **Cuerpo a cuerpo (normal, espadachín, ninja)** — `IA_ENEMIGOS.normal` (`js/logica/enemigos.js`). Estados nuevos:
  - `perseguir` (camina) → `esperar` (quieto en guardia, ya no camina en el lugar) → `preparar` (aviso de **0,25 s**, se echa hacia atrás; espadachín 0,30, ninja 0,22) → `atacar` (golpe, **quieto**: ya no da el pasito de 160 px/s) → `recuperar` (0,22 s) → espera y repite.
  - Espera entre ataques **0,54–1,14 s** (antes 0,9–1,9: 40% menos), más un retraso fijo al azar por enemigo (0 a 0,35 s, `desfaseMax`) para que no ataquen todos juntos.
  - **Máximo 4 atacando** (aviso o golpe) al mismo jugador (`maxAtacantesPorJugador`); los demás esperan a 1,7 veces su alcance y entran cuando hay lugar. Se cuenta en `Mundo.actualizar` (`jugador.atacantes`).
  - Ya no se empujan entre ellos caminando cuando están quietos (se apartan despacio sin mover las piernas).
- **Velocidad:** enemigos **+30%** (`velocidadMult`) y **+5% por mundo** (`velocidadPorMundo`: Isla +0%, Cielo +5% … Jungla +20%). Jefes **+15%** (`velocidadJefeMult`). Se calcula en `Mundo.factorVelocidad()`; cada enemigo guarda su `velocidad`.
- **Piernas sin patinar:** la fase de caminar avanza según los píxeles recorridos (`ritmoPaso: 0.078`, dividido por el tamaño del enemigo; también en los jefes). `Enemigo.avanzarPaso()`.
- **Arqueros:** se detienen, tensan el arco 0,5 s (antes 0,6), sueltan (0,25 s), recargan (`recuperar`, 0,35 s). Espera entre flechas 1,35–2,15 s (antes 1,7–2,7). La flecha apunta hacia donde va, con un rastro corto y tenue y contorno oscuro, sin brillo.
- **Aves:** vaivén al ritmo del aleteo. Uno de cada 2 ataques (`ave.picadaCada`) es una **picada**: aviso de 0,5 s (`prepPicada`, alas arriba y "!"), se lanza en línea recta hacia el jugador (640 px/s, golpe por contacto con el daño del ave), y vuelve a su altura (`subir`). El otro ataque sigue siendo la bola de fuego.
- **Jefes:** el puñetazo del Gigante (y del Rey de la Jungla) ya no avanza al pegar. Los demás ya se detenían al preparar.
- Un golpe de un enemigo que muere a mitad del ataque deja de hacer daño (`Golpe.actualizar`).
- **En línea:** los estados nuevos (`esperar`, `recuperar`, `prepPicada`, `picada`, `subir`) viajan en el campo `estado` que ya tenían los snapshots, así el invitado ve la misma animación. No hubo que cambiar el formato.

### Daño por segundo de un enemigo normal (contra un jugador quieto, un solo enemigo)
Ciclo antes: 0,42 + 0,22 + 1,4 (promedio) = 2,04 s. Ahora: 0,25 + 0,15 + 0,22 + 0,84 + 0,18 = 1,64 s.

| Nivel (Isla) | Golpe (tramo 1 → último) | Antes (daño/s) | Ahora (daño/s) |
|---|---|---|---|
| Nivel 1 | 4 → 6 | 2,0 → 2,9 | 2,4 → 3,7 |
| Nivel 10 | 4 → 6 (tope 1,5×) | 2,0 → 2,9 | 2,4 → 3,7 |

Es un **+25%** por enemigo. Con 4 atacando a la vez el máximo real lo pone la invulnerabilidad del jugador tras un golpe (0,6 s): como mucho ~10 de daño/s con golpes de 6.

**Propuesta (no aplicada):** si se siente injusto, subir el aviso a 0,3 s (`aviso`) para tener más tiempo de reaccionar, o `enfriamiento: [0.7, 1.3]` (queda en +10% de daño/s en lugar de +25%).

### Cómo probarlo
Jugar Isla 1 y quedarse quieto: los enemigos llegan corriendo, se paran, muestran "!", pegan sin avanzar y vuelven a la guardia. Con muchos alrededor, nunca más de 4 muestran "!" o pegan a la vez.

## 32. Espada rápida: H1 y H2 sin esperar (v1.16)

Respaldo: etiqueta `respaldo-antes-espada-rapida`. Números en `config/balance.js` → `BALANCE.espadaRapida`.

### Qué cambió
- **Cada pulsación de H1 o H2 lanza su corte al instante**, aunque el anterior siga en pantalla. Antes el "bloqueo" de 0,30/0,35 s tiraba las pulsaciones hechas en ese tiempo. Ahora el bloqueo de H1/H2 sigue frenando a H3 y H4 (como antes), pero no a otro corte de H1/H2 (`j.bloqueoSoloRapidas`, `COMBOS.procesar(..., 'bloqueo')`).
- **Hasta 3 cortes de cada habilidad a la vez** (`maxCortes`; un corte cuenta 0,33 s, `duracionCorte`). Si ya hay 3, la pulsación espera y sale apenas termina uno (hasta 0,3 s; `Jugador.cortesEnEspera`).
- **Mínimo 0,08 s entre pulsaciones** de la misma habilidad (`intervaloMin`): lo que llega antes se toma como doble registro y se descarta.
- **Cada corte tiene su propia zona de golpe** (un `Golpe` o una cuchilla nuevos): un corte no golpea dos veces al mismo enemigo, pero dos cortes distintos sí. Daño y maná por corte sin cambios (H1: 2 de maná, H2: 4).
- **Se ve igual, ~25% más rápido** (`velocidadAnim: 1.25`): la animación del personaje (`animDisparo.vel`, en `js/dibujo/personajes.js`) y el arco de la espada (0,22 → 0,18 s).
- **Pausa de impacto:** antes, las pulsaciones hechas durante la pausa de impacto (el mundo se congela un instante al golpear) se perdían. Ahora se guardan y salen enseguida (`Mundo.guardarPulsos` / `soltarPulsos`). Esto vale para todas las habilidades y el salto.
- **Sin trucos:** el saltito de H1 en el aire solo se da una vez cada 0,5 s (`saltitoAireCada`; si no, pulsando H1 se podía flotar), y el pasito de H2 no se suma si ya va rápido.
- **Combos:** salen igual que antes (H1+H2 juntas o la segunda dentro de 250 ms). Probado: H1 y H2 separadas 400 ms no hacen combo; H2 tres veces seguidas da 3 cortes y ningún combo.
- **En línea:** el invitado ya mandaba sus pulsaciones como contadores (número de secuencia por habilidad). Ahora el líder (`ControlRemoto`) cuenta cuántas pulsaciones nuevas trae cada mensaje y las usa una por una, separadas 0,08 s. Antes, dos pulsaciones dentro del mismo envío se juntaban en una.
- **Celular:** cada toque de un botón es una pulsación, igual que una tecla.

### Probado (lógica real, 60 pasos por segundo)
| Prueba | Resultado |
|---|---|
| H2 tres veces (cada 0,1 s) | 3 cortes, 12 de maná |
| 3 cortes de H2 sobre el mismo enemigo | 66 de daño (3 × 22) |
| H2 dos veces en pasos seguidos (16 ms) | 1 corte (doble registro) |
| Invitado: un mensaje con 3 pulsaciones de H2 | 3 cortes |
| H1 y luego H2 a los 400 ms | sin combo |
| H4 justo después de H2 | espera el bloqueo, como antes |

### Cómo probarlo
Pulsar 2 (o K) tres veces rápido: salen tres arcos seguidos y la barra de maná baja 12.

## 33. Menú de inicio nuevo (v1.17)

Respaldo: etiqueta `respaldo-antes-menu-nuevo`. Código en `js/ui/menus.js` y `js/ui/menu_enlinea.js`; textos en `config/interfaz.js` → `textosMenu`; estilos al final de `css/estilo.css`.

### Qué cambió
- **Menú principal:**
  - Laptop/PC: **Nivel solitario** "(sin internet)", **Niveles en pareja** "(local, sin internet)" y **🌐 Jugar en línea** "(2 usuarios, cada uno en su dispositivo)".
  - Celular: Nivel solitario y Jugar en línea (pareja local sigue oculta).
  - Siguen Tienda, Cómo jugar, pantalla completa, monedas y el número de versión.
  - **El botón Versus salió del menú principal**; todo su código sigue igual, ahora se entra desde "Jugar en línea".
- **Submenús** (`Menus.submenuModo`):
  - Nivel solitario → **Normal** / **♾ Infinito**.
  - Niveles en pareja (solo PC) → Normal / Infinito.
  - Jugar en línea → Normal / Infinito / **⚔ Versus**. En PC, Versus pregunta "Local" o "En línea"; en celular va directo a en línea.
- **Infinito:** la pantalla de elegir personaje muestra, en lugar de mundo y nivel, los **mundos desbloqueados** (por defecto Isla Flotante; se recuerda en `Guardado.datos.mundoInfinito`) y el récord.
- **Atrás:** cada submenú tiene "← Atrás". **Esc** también vuelve (en la tienda y en Cómo jugar cierra). Con teclado: flechas ↑/↓ para moverse entre botones y Enter o Espacio para elegir (antes el juego "se comía" Enter y Espacio). Con mouse y toque, igual que siempre.
- **Celular horizontal (800×360):** todos los menús nuevos caben sin desplazar (medido: el más alto, la elección de Infinito, ocupa 318 de 360 px).
- **Sala en línea:** el líder elige entre **🤝 Normal**, **♾ Infinito** (con el mundo) y **⚔ Versus**. El invitado ve el modo elegido (y el mundo, en Infinito). Mensajes `modoSala` y `hola` llevan ahora también `mundo`.
- **Cómo jugar:** se agregó la espada rápida (pestaña Habilidades) y el modo infinito (pestaña Consejos).

## 34. Modo infinito (v1.18)

Respaldo: etiqueta `respaldo-antes-modo-infinito`. Código nuevo: `js/logica/infinito.js` (se carga después de `mundo.js`). Números: `config/balance.js` → `BALANCE.infinito`.

### Cómo funciona
- Disponible en **solitario**, **pareja local (PC)** y **pareja en línea**. No en versus.
- **Escenario:** uno por mundo (`infinito-isla`, `infinito-cielo` … `infinito-jungla`), una arena de 2200 px con 5 plataformas, el fondo, los colores y los enemigos de ese mundo. Se elige entre los mundos desbloqueados (por defecto Isla Flotante).
- **Mismas reglas del modo normal:** vida, maná, tienda, mejoras, robo de vida, revivir (2 por partida en pareja), pausa, esferas de maná (cada 12 s, +25; con jefe 2/3) y 1 moneda por enemigo.
- **Oleadas** (`Mundo.actualizarInfinito`): entre oleadas hay 2,5 s de pausa con el cartel "OLEADA N". Al terminar una oleada, cada jugador recupera el 40% de su vida (la misma curación de cada tramo; `curaOleada: null`).
  - Enemigos por oleada: 4 + 0,6 × (n − 1), máximo 15 (en pareja ×1,5); nunca más de 12 vivos.
  - A distancia: 15% en la oleada 1, +1,2% por oleada, máximo 45% (y nunca más de 5 vivos). Aves: 1 cada 3 oleadas, máximo 4. Ninjas desde la oleada 4, magos desde la 6 (si el mundo los tiene).
  - **Daño** (`danioInfinito`): el del enemigo del nivel 1 del mundo, **+2 por oleada hasta la 5 y +1 por oleada desde la 6**, con **tope del 30%** de la vida máxima del jugador (jefes 35%). No usa el daño por tramo.
  - **Vida:** la del enemigo del nivel 1 del mundo × 1,05 por oleada.
  - **Velocidad:** +2% por oleada, tope +40% (sobre la velocidad normal de v1.15). Cadencia de arqueros +1,5% por oleada, tope +30%.
- **Jefe cada 10 oleadas** (10, 20, 30…): el jefe del mundo (Gigante, Arquero Maestro, Mago Cósmico, Ninja Sombra o Rey de la Jungla). Vida = 10 × enemigo de esa oleada × 1,25 por cada jefe anterior (pareja ×1,6); su daño también ×1,25 por jefe. Caen refuerzos como siempre y más esferas. Al derrotarlo: **+60 monedas**.
- **HUD:** "Oleada N · Mejor: M" en el lugar del texto "Nivel · Tramo" (con jefe, va debajo de su barra).
- **Fin:** cuando caen todos los jugadores, pantalla "FIN DEL INFINITO" con la oleada alcanzada, las monedas ganadas y el mejor récord (o "¡Nuevo récord!"), y los botones **Reintentar** y **Menú** (en línea, "Volver a la sala"). Récord por modo en `Guardado.datos.recordInfinito` (`solo`, `pareja`, `enlinea`).
- **En línea:** el líder simula todo. El invitado arma el mismo escenario por su nombre; la oleada viaja en `tramoActual` (ya estaba en los snapshots), y el jefe, las esferas y los enemigos como siempre. El mensaje `fin` lleva `oleada`; el invitado ve la misma pantalla de fin sin botones y guarda su propio récord "en línea". El líder decide el reinicio. La reconexión es la misma de las demás partidas.

### Tabla: enemigo normal de la Isla por oleada
Daño = golpe del enemigo normal (base 4). Velocidad en px/s (antes de v1.15 era 135).

| Oleada | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 (jefe) | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Enemigos (solo / pareja) | 4/6 | 5/7 | 5/8 | 6/9 | 6/10 | 7/11 | 8/11 | 8/12 | 9/13 | Gigante | 10/15 | 11/15 |
| Vida | 70 | 74 | 77 | 81 | 85 | 89 | 94 | 98 | 103 | 1090 (pareja 1744) | 114 | 120 |
| Daño | 4 | 6 | 8 | 10 | 12 | 13 | 14 | 15 | 16 | Gigante ×1 | 18 | 19 |
| Velocidad | 176 | 179 | 183 | 186 | 190 | 193 | 197 | 200 | 204 | 102 (jefe) | 211 | 214 |

(La tabla completa hasta la oleada 30 está en la sección 36.)

### Probado
- Simulación de la lógica real hasta la oleada 12, en solitario y en pareja: oleadas, jefe en la 10 (+60 monedas), números de la tabla, sin errores.
- Solitario por el menú (laptop y celular), pareja local por el menú, fin con Reintentar.
- Sala en línea (líder laptop, invitado celular): el invitado ve el modo elegido, la oleada, el jefe de la oleada 10, la 11, la pantalla de fin, y el reinicio del líder.

## 35. Mejor animación de los enemigos (v1.19)

Respaldo: etiqueta `respaldo-antes-animacion-enemigos`. Todo dibujado por código (sin imágenes nuevas) en `js/dibujo/stickman.js`. Números en `config/interfaz.js` → `animEnemigos` (solo cambian cómo se ven).

### Qué cambió
- **Caminar:** ciclo de piernas al ritmo del movimiento (v1.15), balanceo de brazos, inclinación hacia adelante y **rebote** de cabeza y cuerpo (2,5 px, dos veces por ciclo: arriba cuando las piernas se cruzan).
- **Ataque:** el aviso se echa hacia atrás **cada vez más** hasta el golpe; al pegar, el cuerpo se **estira** hacia adelante un 16% y vuelve.
- **Recibir daño:** destello (como antes) y un **encogimiento** rápido de 0,14 s, sin mover al enemigo ni frenarlo. Un golpe repetido antes de 0,25 s (`encogeMinimo`) no reinicia la animación. Se detecta en el dibujo cuando sube el destello, así también se ve igual en el invitado.
- **Muerte:** cae en 0,25 s (antes 0,35) y se desvanece entre 0,35 y 0,8 s (antes 0,7 a 1,4). Un enemigo ya invisible no se dibuja.
- **Arqueros:** tensan la cuerda poco a poco con la flecha puesta y la cuerda vibra al soltar.
- **Aves:** aleteo de siempre, vaivén al ritmo del aleteo, alas arriba en el aviso y plegadas en la picada (v1.15).

### Rendimiento (oleada grande: 12 enemigos de a pie + 3 aves, golpes y destellos, 6 s; navegador de prueba en la laptop)
| | Antes (v1.18) promedio / p95 / peor | Después (v1.19) promedio / p95 / peor |
|---|---|---|
| Laptop 1280×800 | 1,83 / 2,7 / 5,7 ms | 2,11 / 2,7 / 5,5 ms (2.ª medición 2,12 / 2,7 / 5,9) |
| Celular 800×360 | 1,70 / 2,3 / 4,1 ms | 1,91 / 2,4 / 4,0 ms (2.ª medición 1,69 / 2,3 / 5,9) |

Tiempo de dibujo de cada cuadro (el límite para 60 FPS es 16,7 ms). La diferencia está dentro de la variación entre mediciones. No se agregaron brillos, sombras ni partículas: los límites de efectos y la calidad automática no cambian.

### Carpeta `enemigos_nuevos/` (solo inspeccionada; NO se integró, movió ni borró)
21 imágenes PNG, todas en color RGB **sin transparencia, con fondo verde** (verde neón para recortar):

| Archivo | Tamaño (px) |
|---|---|
| Cinco flechas elementales sobre verde neón.png | 2172 × 724 |
| Hoja de poses del arquero tribal forestal.png | 1536 × 1024 |
| Hoja de sprites de astronauta morado.png | 1536 × 1024 |
| Hoja de sprites de ave chibi voladora.png | 1536 × 1024 |
| Hoja de sprites de dron cíclope.png | 1536 × 1024 |
| Hoja de sprites de personaje chibi alado.png | 1536 × 1024 |
| Hoja de sprites de polilla morada.png | 1536 × 1024 |
| Hoja de sprites del arquero chibi.png | 1536 × 1024 |
| Hoja de sprites del arquero del bosque.png | 1536 × 1024 |
| Hoja de sprites del arquero espacial.png | 1536 × 1024 |
| Hoja de sprites del caballero espacial 中国福利彩票天天.png | 1536 × 1024 |
| Hoja de sprites del chamán tribal.png | 1536 × 1024 |
| Hoja de sprites del guardián forestal.png | 1536 × 1024 |
| Hoja de sprites del guerrero hoja.png | 1536 × 1024 |
| Hoja de sprites del obrero azul.png | 1536 × 1024 |
| Hoja guerrera_ sprite sheet animado.png | 1536 × 1024 |
| Sprite de arquero encapuchado.png | 1536 × 1024 |
| Sprite de ave tormentosa animada.png | 1536 × 1024 |
| Sprite de combate del rey de la tormenta.png | 1536 × 1024 |
| Sprite de dron enojado en acción.png | 1536 × 1024 |
| Sprite de jefe constructor en acción.png | 1536 × 1024 |

Cada una pesa entre 1,3 y 1,7 MB. Si algún día se usan, habría que quitar el fondo verde, cortar los cuadros y achicarlas (como las hojas de Bubu y Dudu para celular). La carpeta no está en el repositorio (no se subió).

## 36. Pruebas y cierre de la tarea (v1.20)

Sin cambios de juego; solo documentos. Pruebas con navegador automático en celular horizontal (800×360, táctil) y laptop (1280×800). Scripts de prueba en `.playwright-mcp/` (carpeta local, no se sube).

### Enemigo normal por oleada en el modo infinito (Isla; daño base 4, vida base 70)
Velocidad en px/s (antes de v1.15 un enemigo normal caminaba a 135). Enemigos = cantidad en solitario (pareja ×1,5, máximo 15).

| Oleada | Vida | Daño por golpe | Velocidad | Enemigos | Jefe (vida en solitario) |
|---|---|---|---|---|---|
| 1 | 70 | 4 | 176 | 4 | |
| 2 | 74 | 6 | 179 | 5 | |
| 3 | 77 | 8 | 183 | 5 | |
| 4 | 81 | 10 | 186 | 6 | |
| 5 | 85 | 12 | 190 | 6 | |
| 6 | 89 | 13 | 193 | 7 | |
| 7 | 94 | 14 | 197 | 8 | |
| 8 | 98 | 15 | 200 | 8 | |
| 9 | 103 | 16 | 204 | 9 | |
| 10 | 109 | 17 | 207 | — | **1090** (Gigante, daño ×1) |
| 11 | 114 | 18 | 211 | 10 | |
| 12 | 120 | 19 | 214 | 11 | |
| 13 | 126 | 20 | 218 | 11 | |
| 14 | 132 | 21 | 221 | 12 | |
| 15 | 139 | 22 | 225 | 12 | |
| 16 | 146 | 23 | 228 | 13 | |
| 17 | 153 | 24 | 232 | 14 | |
| 18 | 160 | 25 | 235 | 14 | |
| 19 | 168 | 26 | 239 | 15 | |
| 20 | 177 | 27 | 242 | — | **2213** (×1,25) |
| 21 | 186 | 28 | 246 (tope +40%) | 15 | |
| 22 | 195 | 29 | 246 | 15 | |
| 23 | 205 | 30 (tope 30%) | 246 | 15 | |
| 24 | 215 | 30 | 246 | 15 | |
| 25 | 226 | 30 | 246 | 15 | |
| 26 | 237 | 30 | 246 | 15 | |
| 27 | 249 | 30 | 246 | 15 | |
| 28 | 261 | 30 | 246 | 15 | |
| 29 | 274 | 30 | 246 | 15 | |
| 30 | 288 | 30 | 246 | — | **4500** (×1,56) |

En otros mundos la vida empieza en la de su nivel 1 (Cielo 100, Espacio 130, Ciudad 160, Jungla 190), el daño suma su extra (+1 o +2) y la velocidad su +5% por mundo.

### Tiempos de cuadro (dibujo; oleada de 12 enemigos + 3 aves): ver sección 35
Laptop 1,83 → 2,11 ms de promedio (p95 2,7 → 2,7). Celular 1,70 → 1,69–1,91 ms (p95 2,3 → 2,3–2,4). Sin cambio real.

### Qué se probó
- **Menús nuevos** en celular y laptop: botones de cada submenú, Atrás, Esc, flechas + Enter; todo cabe en 800×360 sin desplazar.
- **Enemigos que se detienen al atacar:** capturas seguidas (aviso "!", golpe estirado, recuperación, guardia); nunca más de 4 atacando al mismo jugador (prueba con 10 enemigos).
- **3 pulsaciones rápidas de H2 = 3 cortes:** con teclado en laptop y con el botón táctil en celular (el maná baja 12 en los dos), y la prueba de lógica de la sección 32 (3 cortes = 66 de daño al mismo enemigo). En pantalla los arcos se ven superpuestos porque siguen al personaje.
- **Modo infinito acelerado** (enemigos que mueren al llegar, pausa corta entre oleadas) hasta pasar la oleada 10:
  - Solitario en Cielo: jefe Arquero Maestro en la oleada 10 (1550 de vida), sigue a la 11.
  - Pareja local en Cielo: jefe con 2480 de vida (×1,6), sigue a la 11.
  - Sala en línea (líder laptop, invitado celular, conexión real): ver sección 34; el invitado vio el modo en la sala, la oleada 10 con el Gigante, la 11, la pantalla de fin y el reinicio del líder.
- Sin errores en ninguna prueba.

### No se pudo probar
- Con dedos en un celular real ni con dos dispositivos reales.
- Partidas largas jugadas a mano (la dificultad real para una persona del modo infinito y de los enemigos más rápidos).
- La reconexión del invitado en medio del modo infinito (usa el mismo camino que las demás partidas).

### Propuestas que NO se aplicaron
1. **Aviso de 0,25 s** (pedido) puede ser poco para reaccionar en celular: subirlo a 0,3 s (`comportamiento.aviso`), o espera entre ataques `[0.7, 1.3]` (+10% de daño por segundo en lugar de +25%).
2. **Modo infinito después de la oleada 20:** el golpe llega al tope de 30 en la 23 (4 golpes te tiran) y la vida sigue creciendo ×1,05 sin tope (288 en la 30). Si se siente imposible, poner un tope de vida (por ejemplo ×3 de la inicial) o bajar `vidaPorOleada` a 1,04.
3. **Los 3 cortes de H2 se dibujan en el mismo lugar** (siguen al personaje): si se quiere que se distingan, cada arco podría salir un poco girado o más grande que el anterior.

### PENDIENTE
Nada de la tarea quedó sin hacer.

## 37. Controles estilo Mobile Legends y básico gratis (v1.21)

Respaldo: etiqueta `respaldo-antes-controles-ml`.

### Ataque básico (lo que era H2) y límite de velocidad
- **H2 es el ATAQUE BÁSICO:** no cuesta maná (antes 4), no tiene enfriamiento y hace el mismo daño (22, con las mejoras de la tienda, que sigue llamándolo "Espada (H2)"). Usa la misma tecla de siempre (2 o K; el jugador 2, 8).
- **Límite de velocidad** (`config/balance.js` → `BALANCE.ritmoAtaque`), con ventanas deslizantes que se cumplen a la vez:
  - **Básico:** máximo 2 ataques en cualquier ventana de 0,8 s y 3 en cualquier ventana de 1,0 s, con 0,1 s como mínimo entre dos.
  - **H1:** máximo 3 por segundo, además de su maná.
  - **Memoria de pulsación:** si se pulsa hasta 0,2 s antes de poder atacar, el ataque sale en el primer momento permitido. Si falta más, la pulsación se descarta.
  - Reemplaza al tope de "3 cortes a la vez" de v1.16 (`espadaRapida.maxCortes` ya no se usa). La animación sigue 25% más rápida y cada ataque es un golpe propio: un ataque no pega dos veces al mismo enemigo, pero dos ataques distintos sí.
  - Código: `HABILIDADES.puedeCortar` / `momentoPermitido` y `Jugador.cortesEnEspera`.
- **H1 y el básico ya no frenan a H3 y H4** (su `bloqueo` pasó a 0; antes 0,30 y 0,35). Si no, machacando el básico, H3 y H4 casi nunca salían.
- **En línea:** el invitado manda sus pulsaciones como contadores numerados (cada mensaje lleva la cuenta acumulada). El líder las suelta una por una, separadas 0,1 s, y les aplica los mismos límites que al jugador local.

**Medido** (lógica real, 60 pasos por segundo; tiempos de cada ataque desde el primero):

| Prueba | Ataques | Tiempos (s) | Máx. en 0,8 s | Máx. en 1,0 s |
|---|---|---|---|---|
| 10 pulsaciones cada 0,1 s | 4 | 0 · 0,1 · 0,8 · 1,0 | 2 | 3 |
| Machacar 5 s (cada 0,05 s) | 13 | 0 · 0,1 · 0,8 · 1,0 · 1,6 · 1,8 · 2,4 · 2,6 · 3,2 · 3,4 · 4,0 · 4,2 · 4,8 | 2 | 3 |
| H1 machacando 3 s | 9 | 0 · 0,1 · 0,2 · 1,0 · 1,1 · 1,2 · 2,0 · 2,1 · 2,2 | 3 | 3 |

Los dos primeros salen casi juntos (espada doble) y después de a dos cada 0,8 s: unos 2,5 por segundo sostenidos.

### Botones del celular (`config/interfaz.js` → `botonesML`)
- **Disposición:**
  - **Básico** grande en la esquina de abajo a la derecha.
  - **H1, H3 y H4** en arco a su izquierda y arriba: H1 la más cercana y H4 la más alta.
  - **Salto** arriba de las habilidades, pegado al borde derecho.
  - Revivir, a la izquierda del arco.
  - Todo se mide en fracción del alto de la pantalla, con mínimo y máximo en px. El arco se define por ángulo y distancia al centro del básico.
  - Lo coloca `ControlesTactiles.medidasBotones` / `colocarBotones`.
- **Botones:** solo el ícono, sin texto.
  - **Enfriamiento:** una capa oscura que gira y se vacía, con los segundos en el centro.
  - **Costo de maná:** insignia azul abajo.
  - **Sin maná suficiente:** el botón se ve apagado, con tinte azul.
  - Sin brillos.
- **Indicadores de combo:** 3 circulitos a la izquierda del arco que se encienden cuando el combo tiene maná y no está en enfriamiento. No se tocan.
- **Multitoque:** cada dedo se sigue por su identificador. Probado con toques reales: joystick, básico y salto a la vez responden los tres.
- **HUD de arriba en celular:** ya no tiene los cuadros de habilidades y combos (`hudCelular.sinCajas`). Quedan vida, maná, monedas, "Nivel · Tramo", Pausa y pantalla completa. El icono de pantalla completa va a la **izquierda** de Pausa (`pantallaCompleta.celularAlLado`).
  - Alto del HUD: 14% en 800×360 (antes 25% por el icono debajo de Pausa) y 12% en 2000×900.
- **Laptop/PC:** el HUD conserva los cuadros, ahora en este orden: **Básico** (con la tecla de H2 y costo 0), H1, H3 y H4 (`habilidades.ordenHud`). Las teclas no cambiaron.
- Vale para solitario, pareja local (PC), en línea, infinito y versus (en versus, siempre daño base).

### Medidas (sin solapes ni botones fuera de la pantalla)
| Pantalla | Básico | H1/H3/H4 | Salto |
|---|---|---|---|
| 800×360 | 97 px | 63 px | 72 px |
| 2000×900 | 190 px | 124 px | 130 px |

Capturas antes y después en 800×360 y 2000×900, en la carpeta de pruebas (no se suben al repositorio).

## 38. Combos nuevos y habilidades fuertes (v1.22)

Respaldo: etiqueta `respaldo-antes-combos-nuevos`.

### Combos (`config/balance.js` → `combos[].par`)
| Combo | Antes | Ahora | Maná | Enfriamiento |
|---|---|---|---|---|
| Corte volador | H1+H2 | **H1+H3** | 12 | 3 s |
| Torbellino relámpago | H2+H3 | **H1+H4** | 25 | 10 s |
| Cataclismo | H3+H4 | **H3+H4** | 45 | 20 s |

- Mismos nombres, ids y mejoras de la tienda (mejoras 5, 6 y 7). Solo cambian los botones.
- **Cómo se activan:** las dos teclas o botones casi a la vez, con una ventana de **120 ms** (`BALANCE.ventanaComboMs`; antes 250).
  - La primera habilidad sale al instante. Si la segunda llega a tiempo, sale el combo y se devuelve el maná de la primera.
  - Separadas por más de 120 ms, cada una sale sola.
  - En celular vale tocar los dos botones con dos dedos, o deslizar de uno al otro.
  - El básico (H2) no forma combos.
- **Indicador de combo listo:** en celular, los 3 circulitos junto al arco se encienden cuando hay maná y el combo no está en enfriamiento. En laptop, el cuadro del combo tiene borde amarillo.
- **Probado** (lógica real):

  | Prueba | Resultado |
  |---|---|
  | H1+H3 a la vez | Corte volador |
  | H1 y H3 a 100 ms | Corte volador |
  | H1 y H3 a 200 ms | nada (salen las dos solas) |
  | H1+H4 a la vez | Torbellino |
  | H4 y H1 a 80 ms | Torbellino |
  | H3+H4 | Cataclismo |
  | H1+básico | nada |
  | básico+H3 | nada |

### Habilidades fuertes: ajustes aplicados (pequeños)
1. **H1:** daño 16 → **24**, maná 2 → **3**. Antes rendía menos que el básico, que es gratis.
2. **Corte volador:** daño 40 → **45**. **Torbellino:** 84 → **96** (16 por golpe). Así cada combo vale más que usar sus dos habilidades por separado.
3. **El básico no recarga maná al golpear** (`jugador.manaPorGolpeBasico: 0`). Si no, al ser gratis y dar +2 por golpe, el maná sobraba siempre. Probado: 13 golpes del básico en 5 s hacen 286 de daño y el maná no se mueve. Las demás habilidades siguen dando +2 por golpe.

Las mejoras de la tienda multiplican el daño nuevo (H1 con todas: 48) y los precios no cambian.

### Tabla (`node herramientas/tabla_habilidades.js`)
Supuestos para el grupo de 3 enemigos: las áreas hacen en promedio el 70% (Cataclismo, 80%); H3 y Corte volador atraviesan la fila; el básico y H1 golpean a uno.

**Antes (v1.20)**

| Habilidad | Daño | Maná | Enfr. | Ritmo | Daño a 3 | Daño por maná |
|---|---|---|---|---|---|---|
| H2 (espada) | 22 | 4 | — | hasta 3 cortes a la vez | 22 | 5,5 |
| H1 | 16 | 2 | — | hasta 3 a la vez | 16 | 8,0 |
| H3 | 35 | 10 | 3 s | — | 105 | 10,5 |
| H4 | 70 | 20 | 7 s | — | 147 | 7,3 |
| Corte volador (H1+H2) | 40 | 12 | 3 s | — | 120 | 10,0 |
| Torbellino (H2+H3) | 84 | 25 | 10 s | — | 176 | 7,0 |
| Cataclismo (H3+H4) | 100 | 45 | 20 s | — | 240 | 5,3 |

**Ahora (v1.22)**

| Habilidad | Daño | Maná | Enfr. | Usos/s máx. | Daño/s a 1 | Daño a 3 | Daño por maná |
|---|---|---|---|---|---|---|---|
| Básico (H2) | 22 | 0 | — | 2,5 | 55 | 22 | gratis |
| H1 | 24 | 3 | — | 3 | 72 | 24 | 8,0 |
| H3 | 35 | 10 | 3 s | 0,33 | 12 | 105 | 10,5 |
| H4 | 70 | 20 | 7 s | 0,14 | 10 | 147 | 7,3 |
| Corte volador (H1+H3) | 45 | 12 | 3 s | 0,33 | 15 | 135 | 11,3 |
| Torbellino (H1+H4) | 96 | 25 | 10 s | 0,10 | 10 | 202 | 8,1 |
| Cataclismo (H3+H4) | 100 | 45 | 20 s | 0,05 | 5 | 240 | 5,3 |

- **Escalones**, de menos a más maná: básico 22 → H1 24 → H3 105 → Corte 135 → H4 147 → Torbellino 202 → Cataclismo 240 (daño a un grupo de 3). Todos suben.
- **Combo contra sus dos habilidades por separado:**

  | Combo | Daño a 3 | Sus dos habilidades por separado |
  |---|---|---|
  | Corte volador | 135 | 129 |
  | Torbellino | 202 | 171 |
  | Cataclismo | 240 | 252 (mitad de maná) |

### Propuestas (no aplicadas)
1. **El básico rinde ~55 de daño por segundo, no ~25** (**aplicada en v1.24**, sección 40: daño 12): 22 de daño × 2,5 golpes por segundo. Si se quieren unos 25–35 por segundo, habría que bajar su daño a 10–14, pero eso haría los niveles más lentos.
2. **Cataclismo:** a 3 enemigos rinde menos que H3+H4 (240 contra 252, con 15 más de maná). Su ventaja es el radio grande (380 px: alcanza más enemigos). El pedido dice "radio reducido a la mitad", pero el radio actual es 380 (v1.03 lo subió de 260). Propuesta: daño 100 → 115, o dejarlo así porque contra 5 o más enemigos ya rinde mucho más (400 o más).
3. **H1 a 72 de daño por segundo** (si se machaca a 3 por segundo) gasta 9 de maná por segundo, más de lo que entra (5 por segundo + 2 por golpe): sirve en ráfagas, no todo el tiempo. Si se quiere más barato, maná 2.

## 39. Pruebas de cierre de los controles nuevos (v1.23)

Con navegador automático, en celular horizontal (800×360 y 2000×900, táctil) y en laptop (1280×800).

| Prueba | Resultado |
|---|---|
| Botones sin solaparse (800×360 y 2000×900) | 0 solapes, ninguno fuera de la pantalla |
| Multitoque con toques reales: joystick + básico + salto a la vez | Los tres responden (camina, ataca y salta) |
| Enfriamiento visible | Capa oscura que gira, segundos en el centro, insignia de maná y tinte azul sin maná |
| HUD de arriba en celular | Sin cuadros de habilidades; ocupa el 14% del alto (800×360) |
| Límite del básico (lógica real) | 2 casi juntos y luego de a dos cada 0,8 s; nunca más de 2 en 0,8 s ni más de 3 en 1 s |
| Los 3 combos | Corte volador (H1+H3), Torbellino (H1+H4), Cataclismo (H3+H4); a 200 ms no salen; el básico no combina |
| Solitario con el bot (Isla 1, Isla 5, Cielo 3) | 2 de 2 victorias en cada uno |
| Sala en línea: el invitado (celular) toca el básico 12 veces cada ~50 ms | El líder lo deja salir 6 veces: 0 · 0,17 · 0,8 · 1,0 · 1,6 · 1,8 s (máx. 2 en 0,8 s y 3 en 1 s) |
| Sala en línea: el invitado toca H1 y H3 con dos dedos | Corte volador en el líder |
| Versus en línea | El básico del invitado le hace 18 a Bubu (daño base × 0,8); el maná del invitado no baja |
| Versus local (teclas 2 y 8) | Cada uno le hace 36 al otro (2 golpes de 18) |

**Nota sobre las herramientas:** el bot de `simular_niveles.js` cuenta una habilidad como "usada" si bajó el maná o empezó un enfriamiento. Como el básico no tiene ninguno de los dos, su contador queda en 0 aunque el bot lo pulse.

### No se pudo probar
- Con dedos en un celular real ni en dos dispositivos reales (los toques se simularon con el navegador).
- Partidas largas jugadas a mano con los controles nuevos.

## 40. Básico con 12 de daño (v1.24)

Respaldo: etiqueta `respaldo-antes-basico-12`. Es la propuesta 1 de la sección 38, elegida por el usuario.

- `BALANCE.habilidades[1].danio`: **12** (antes 22). Lo demás del básico no cambia: gratis, sin enfriamiento y con el mismo límite de velocidad.
- **Daño por segundo contra un enemigo:** 12 × 2,5 = **30** (antes 55).
- **Versus:** 12 × 0,8 = **10** por golpe.
- **Tienda:** la mejora "Espada (H2)" lo sube 20% por nivel, hasta **24** con las 5 compras. Los precios no cambian.
- **Escalones de daño a 3 enemigos:**

  | Básico | H1 | H3 | Corte volador | H4 | Torbellino | Cataclismo |
  |---|---|---|---|---|---|---|
  | **12** | 24 | 105 | 135 | 147 | 202 | 240 |

- **Bot** (3 partidas por nivel, mejoras según las monedas):

  | Nivel | Ganadas | Minutos | Minutos con el básico a 22 |
  |---|---|---|---|
  | Isla 1 | 3 de 3 | 2,8 | 2,8 |
  | Isla 5 | 3 de 3 | 5,9 | 5,7 |
  | Cielo 3 | 3 de 3 | 4,3 | 4,1 |
  | Espacio 5 | 3 de 3 | 6,6 | — |
  | Jungla 5 | 3 de 3 | 6,9 | — |

  Los niveles duran casi lo mismo, porque el bot pelea sobre todo con H1, H3, H4 y los combos.

---

## 41. Juego instalable, sin internet y con barra de precarga (v1.25)

Respaldo: etiqueta `respaldo-antes-app-android`. Primera fase de la app de Android. No cambia cómo se juega.

- **`manifest.webmanifest`**: nombre "Bubu y Dudu", pantalla completa, horizontal, colores del juego, íconos 192 y 512 (normales y "maskable").
- **`iconos/`**: Bubu delante y Dudu detrás sobre fondo celeste, recortados del primer cuadro de "reposo" de las hojas actuales. Se regeneran con `python herramientas/crear_iconos.py` (también crea los íconos de Android si existe `android/`).
- **`sw.js`** (service worker): la caché se llama `bubududu-<VERSION_JUEGO>`. Al subir una versión nueva se crea otra caché y la vieja se borra sola. La página se pide primero a internet (espera máx. 4 s) y si no hay, se usa la guardada; los archivos se sirven de la caché. **No guarda nada del modo en línea** (PeerJS 0.peerjs.com, Worker TURN, WebRTC); solo el archivo de la librería PeerJS de cdnjs, para que el juego arranque sin internet.
- **`js/app/instalable.js`**: registra `sw.js?v=<VERSION_JUEGO>` (no en la app de Android ni con doble clic) y, al terminar de cargar, le manda la lista de archivos usados para guardarlos.
- **`js/app/precarga.js`**: la primera pantalla "Cargando…" muestra una barra con porcentaje real ("Preparando a Bubu y Dudu… 45%") mientras se descargan y decodifican las hojas; el menú sale cuando todo está listo (las hojas ya se decodificaban y precalentaban antes). Antes de eso, `index.html` muestra "Cargando Bubu y Dudu…" mientras bajan los scripts. No agrega descargas.
- **`js/app/android.js`**: `botonAtrasApp()` para el botón atrás de la app (jugando → pausa; en pausa local → continuar; en un menú → su "Atrás"; menú principal → minimizar) y desbloqueo del audio con el primer toque (`audioJuego()`; el juego todavía no tiene sonidos). En la web no cambia nada.

**Pruebas (celular emulado 844×390):** menú en ~3 s la primera vez; la caché guardó 74 archivos (21 hojas de celular, PeerJS y el fondo de la Jungla). **Sin conexión:** el menú abre en 0,4 s y un nivel solitario se juega sin errores. Chrome no marca ningún error de instalabilidad (`Page.getInstallabilityErrors` vacío), o sea, ofrece "Instalar app".

**Cómo probarlo:** abrir la web en Chrome del celular → menú ⋮ → "Instalar app" (o "Agregar a pantalla principal"). Abrirla una vez con internet; después funciona en modo avión (el modo en línea, claro, necesita internet).

---

## 42. App de Android con Capacitor (v1.26)

Segunda fase de la app. Los archivos del juego van **dentro** de la app (no carga la web por internet). No cambia cómo se juega.

- **`package.json`** + **`package-lock.json`**: Capacitor 9.1.1 (`@capacitor/core`, `cli`, `android`). `npm install` crea `node_modules/` (~29 MB, no se sube).
- **`capacitor.config.json`**: app **"Bubu y Dudu"**, paquete **`com.lujan.bubududu`**, carpeta web `www/`, esquema `https` (la app sirve el juego desde `https://localhost`). `SystemBars`: barras escondidas y sin manejo de márgenes (lo hace `MainActivity`).
- **`herramientas/preparar_app.js`** (`npm run preparar`): copia a `www/` solo lo necesario (≈75 archivos, 5 MB): `index.html`, `manifest`, `css/`, `config/`, `iconos/`, `js/` y las hojas de **celular** (`assets/personajes/movil/`). No copia `prueba-personajes.html`, `_archivo_viejo/`, `enemigos_nuevos/`, los `.md`, `node_modules/`, `herramientas/`, `turn-worker/`, `sw.js`, las hojas originales ni las hojas grandes de PC. **De `js/prueba/` sí copia 3 archivos** (`animaciones.js`, `cuadros_datos.js`, `cuadros.js`), porque `index.html` los carga: definen las hojas de sprites; sin ellos Bubu y Dudu no se dibujan. Comprueba al final que no falte nada de lo que carga `index.html`.
- **`npm run app`**: `preparar` + `npx cap sync android` (copia `www/` a `android/app/src/main/assets/public/`, que no se sube).
- **`android/`**: proyecto de Android generado por Capacitor, con estos cambios:
  - `MainActivity.java`: modo inmersivo (sin barras; deslizando desde el borde aparecen un momento), **pantalla siempre encendida**, margen solo en la **zona de la cámara/muesca** (fondo oscuro del juego) y **botón atrás** → `window.botonAtrasApp()`.
  - `AndroidManifest.xml`: `screenOrientation="sensorLandscape"` (siempre horizontal, en los dos sentidos).
  - `app/build.gradle`: `versionName` = `VERSION_VISIBLE` de `index.html` y `versionCode` = ×100 (v1.26 → 126); firma de "release" desde variables de entorno (Fase 4).
  - Íconos (`mipmap-*`, adaptable con fondo celeste) y pantalla de inicio (`splash.png`) creados con `python herramientas/crear_iconos.py`. Colores en `res/values/colores_juego.xml`.
- **`js/app/android.js`**: en la app usa siempre las hojas de celular; botón atrás: jugando → pausa (el invitado en línea la pide), en pausa local → continuar, en un menú → su "Atrás", en una sala en línea → nada, en el menú principal → la app se **minimiza** (no se cierra). Audio desbloqueado con el primer toque (el juego aún no tiene sonidos).
- **Versión en la portada:** la misma `v1.26` de la web (esquina del menú).
- **En línea dentro de la app:**
  - PeerJS (`0.peerjs.com`) acepta cualquier origen (`Access-Control-Allow-Origin: *`): funciona igual.
  - El **Worker TURN** respondía **403** al origen de la app (`https://localhost`). Se agregó ese origen en `turn-worker/wrangler.toml` (`ORIGENES_PERMITIDOS = "https://lujanesau20-hash.github.io,https://localhost"`). **Hay que aplicarlo en Cloudflare** (ver `turn-worker/README.md`, sección "Permitir la app de Android"). Mientras no se haga, la app juega en línea solo con STUN (igual que antes de tener TURN). La web no cambia.
  - "Compartir enlace" de una sala, dentro de la app, comparte el enlace de la web (`RED_CONFIG.urlWeb` en `config/red.js`), no `https://localhost`.

**Pruebas:** `www/` abierta en el navegador simulando la app (celular 844×390): sin service worker, hojas de celular sin errores, ninguna hoja grande pedida, `v1.26` en la portada, atrás en el menú principal → minimizar, atrás jugando → pausa. **No probado aquí:** la app real en un celular (la laptop tiene Java 17 y Capacitor 9 pide Java 21; el APK se construye en GitHub, sección 43).

---

## 43. El APK se construye solo en GitHub (v1.27)

Tercera fase de la app. No hace falta Android Studio ni Java 21 en la laptop.

- **`.github/workflows/apk-android.yml`** ("Construir APK de Android"). Se ejecuta:
  - **a mano:** pestaña *Actions* → "Construir APK de Android" → *Run workflow*;
  - **al subir una etiqueta** `v…` (ej. `git tag v1.27` + `git push origin v1.27`): además crea una *Release* pública con el APK.
- Pasos: Node 24 → Java 21 (Temurin) → SDK de Android (`android-actions/setup-android`) → `npm ci` → `npm run app` → `./gradlew assembleDebug`.
- Resultado en *Artifacts*: **`BubuyDudu-v<versión>-prueba`** (zip con `BubuyDudu-v<versión>-prueba.apk`), guardado 90 días.
- **Llave de depuración fija:** `android/app/debug.keystore` (contraseña estándar `android`, no es secreta). Sin ella GitHub crea otra llave en cada ejecución y cada APK nuevo obliga a desinstalar el anterior (y se pierde el avance).
- Si existen los secretos de la llave (sección 44), también deja **`BubuyDudu-v<versión>-firmado-googleplay`** (APK firmado + `.aab`).
- `android/gradlew` se guarda con finales de línea de Linux y permiso de ejecución (`.gitattributes`).
- **Permiso necesario:** para subir archivos de `.github/workflows/` la sesión de GitHub CLI de la laptop necesita el permiso `workflow` (`gh auth refresh -h github.com -s workflow`, se autoriza una vez en el navegador).
- Paso a paso para descargar e instalar: `COMO_ACTUALIZAR.md`.

---

## 44. Versión firmada para Google Play (v1.28) — lista, NO publicada

Cuarta fase de la app.

- **Llave de firma** creada con `keytool` (Java 17 de la laptop): RSA 4096, válida ~27 años, alias `bubududu`, contraseña al azar.
  Está **fuera del repositorio**, en `Documentos\BubuyDudu_LLAVE_FIRMA\` (`llave-bubududu.jks`, `CONTRASENA_LLAVE.txt`, `BUBU_LLAVE_BASE64.txt`).
  `.gitignore` ignora `*.jks` y `*.keystore` (menos la llave de depuración). **Hacer 2 copias** (pendrive y Google Drive): sin ella no se puede actualizar la app en Google Play.
- **Secretos de GitHub** (los agrega Luján a mano, pasos en `COMO_ACTUALIZAR.md`): `BUBU_LLAVE_BASE64`, `BUBU_LLAVE_CLAVE`, `BUBU_LLAVE_ALIAS`.
  Con ellos, el flujo de la sección 43 arma también `assembleRelease` y `bundleRelease` → artefacto **`BubuyDudu-v<versión>-firmado-googleplay`** con `…-firmado.apk` y **`…-googleplay.aab`**. La llave se escribe en una carpeta temporal del servidor y se borra al terminar.
- `android/app/build.gradle` firma "release" solo si recibe `BUBU_LLAVE_ARCHIVO`, `BUBU_LLAVE_CLAVE` y `BUBU_LLAVE_ALIAS`. `versionCode` = versión × 100 (debe subir siempre para Google Play).
- Si un día no hubiera Java para crear una llave: Google Play puede generarla ("Firma de apps de Google Play") y solo se le sube una llave de *carga*.

**Lo que falta para publicar en Google Play:**
1. Cuenta de desarrollador de Google Play: **25 USD** (pago único) y verificación de identidad.
2. **Prueba cerrada con al menos 12 testers durante 14 días seguidos** (obligatorio para cuentas personales nuevas antes de pasar a producción).
3. **Política de privacidad** simple en una página web (puede ser una página más en GitHub Pages): el juego guarda el avance solo en el celular y el modo en línea conecta dos dispositivos directamente; no se recogen datos personales.
4. Ficha de la tienda: descripción corta y larga, **capturas** (mín. 2, horizontales), **ícono 512×512** (`iconos/icono-512.png`), gráfico destacado 1024×500, clasificación de contenido (cuestionario) y "Seguridad de los datos".
5. Subir el `.aab` firmado (artefacto de la sección 43) a la pista de prueba cerrada.

---

## 45. Documentos para seguir sin ayuda y APK de prueba (v1.29)

Quinta fase de la app. Sin cambios de juego.

- **`COMO_ACTUALIZAR.md`**: pasos para Luján: (a) subir un cambio a la web, (b) generar un APK nuevo en GitHub, (c) mandarlo por WhatsApp, (d) instalarlo ("instalar apps de origen desconocido"), (e) volver a una versión anterior; y cómo respaldar y subir la llave de firma.
- **`RESUMEN_PARA_CHAT.md`**: una pantalla con el juego, sus archivos, las reglas y la lista de **PENDIENTES** por prioridad, para pegar en cualquier chat de IA.
- **Primer APK construido en GitHub** (ejecución manual, v1.28): `BubuyDudu-v1.28-prueba.apk`, 9,7 MB. Revisado con las herramientas de Android: paquete `com.lujan.bubududu`, `versionCode 128`, Android 8 o más nuevo (minSdk 26, targetSdk 37), `sensorLandscape`, firmado con la llave de depuración fija, 77 archivos del juego dentro (21 hojas de celular, 0 hojas grandes, solo los 3 archivos necesarios de `js/prueba/`, sin `.md` ni `sw.js`).
- Al subir la etiqueta `v1.29`, GitHub crea la Release con `BubuyDudu-v1.29-prueba.apk`: https://github.com/lujanesau20-hash/bubu-dudu-stick-fighters/releases
- **Web pública (v1.28) probada** en celular emulado: menú en ~9 s con internet desde GitHub Pages, caché de 74 archivos y, **sin conexión**, menú en 0,4 s y nivel solitario sin errores.

**No probado (no hay celular ni emulador Android en la laptop):** instalar y abrir la app en un celular real, modo inmersivo, muesca, botón atrás nativo, pantalla encendida y una sala en línea desde la app. El botón atrás y el desbloqueo de audio sí se probaron en el navegador simulando la app.
