# =====================================================================
# CREAR LOS ÍCONOS DE LA APP (web instalable y Android)
# Recorta la cara de Bubu y de Dudu del primer cuadro de "reposo" de sus
# hojas actuales (assets/personajes/) y las pone juntas sobre fondo celeste.
# Uso:  python herramientas/crear_iconos.py
# Crea:
#   iconos/icono-192.png, iconos/icono-512.png              (normales, esquinas redondas)
#   iconos/icono-maskable-192.png, iconos/icono-maskable-512.png (con margen para recortes)
#   android/app/src/main/res/mipmap-*/ic_launcher*.png       (si existe la carpeta android/)
# No modifica las hojas originales.
# =====================================================================
import os
from PIL import Image, ImageDraw

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COLOR_ARRIBA = (120, 200, 255)   # celeste claro
COLOR_ABAJO = (47, 140, 220)     # celeste del juego (más oscuro)

# Zona de la cara y el pecho (se asoman desde abajo) en el primer cuadro de cada hoja de reposo (en píxeles de la hoja)
CARAS = {
    'bubu': (60, 125, 515, 570),
    'dudu': (55, 130, 510, 650),
}


def cara(p):
    hoja = Image.open(os.path.join(RAIZ, 'assets', 'personajes', p, f'{p}_reposo.png')).convert('RGBA')
    return hoja.crop(CARAS[p])


def fondo(tam, redondo):
    """Degradado celeste. redondo=True: esquinas redondas (ícono normal)."""
    img = Image.new('RGBA', (tam, tam))
    d = ImageDraw.Draw(img)
    for y in range(tam):
        t = y / max(1, tam - 1)
        c = tuple(int(COLOR_ARRIBA[i] * (1 - t) + COLOR_ABAJO[i] * t) for i in range(3)) + (255,)
        d.line([(0, y), (tam, y)], fill=c)
    if redondo:
        mascara = Image.new('L', (tam, tam), 0)
        ImageDraw.Draw(mascara).rounded_rectangle([0, 0, tam - 1, tam - 1], radius=int(tam * 0.22), fill=255)
        img.putalpha(mascara)
    return img


def caras_juntas(ancho):
    """Bubu adelante a la izquierda y Dudu (de cuerpo entero, más alto) detrás a la derecha,
    los dos con la misma escala y apoyados en el borde de abajo."""
    b, du = cara('bubu'), cara('dudu')
    b = b.rotate(6, resample=Image.BICUBIC, expand=True)
    du = du.rotate(-5, resample=Image.BICUBIC, expand=True)
    encima = int(b.width * 0.30)
    total = b.width + du.width - encima
    lienzo = Image.new('RGBA', (total, max(b.height, du.height)), (0, 0, 0, 0))
    lienzo.alpha_composite(du, (b.width - encima, lienzo.height - du.height))
    lienzo.alpha_composite(b, (0, lienzo.height - b.height))
    k = ancho / total
    return lienzo.resize((ancho, int(lienzo.height * k)), Image.LANCZOS)


def con_sombra(img, tam):
    """Sombra suave debajo de las caras para que se lean sobre el celeste."""
    sombra = Image.new('RGBA', img.size, (0, 0, 0, 0))
    a = img.getchannel('A').point(lambda v: int(v * 0.35))
    sombra.putalpha(a)
    return sombra


def icono(tam, uso_contenido, redondo, fondo_transparente=False, abajo=0.0):
    base = Image.new('RGBA', (tam, tam), (0, 0, 0, 0)) if fondo_transparente else fondo(tam, redondo)
    grupo = caras_juntas(int(tam * uso_contenido))
    x = (tam - grupo.width) // 2
    # abajo=None: centrado (íconos "maskable", que el celular puede recortar en círculo).
    # Si no, se asoman desde el borde de abajo (el cuerpo queda cortado por el borde).
    y = (tam - grupo.height) // 2 if abajo is None else tam - grupo.height + int(grupo.height * abajo)
    base.alpha_composite(con_sombra(grupo, tam), (x + max(1, tam // 90), y + max(1, tam // 60)))
    base.alpha_composite(grupo, (x, y))
    return base


def guardar(img, ruta):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    img.save(ruta, optimize=True)
    print('creado', os.path.relpath(ruta, RAIZ))


# ---------- Web (manifest.webmanifest) ----------
for t in (192, 512):
    guardar(icono(t, 0.94, True, abajo=0.0), os.path.join(RAIZ, 'iconos', f'icono-{t}.png'))
    # "maskable": el celular puede recortarlo en círculo; el contenido va en el 70% del centro
    guardar(icono(t, 0.70, False, abajo=None), os.path.join(RAIZ, 'iconos', f'icono-maskable-{t}.png'))

# ---------- Android (si ya existe la carpeta android/) ----------
res = os.path.join(RAIZ, 'android', 'app', 'src', 'main', 'res')
if os.path.isdir(res):
    densidades = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
    for nombre, f in densidades.items():
        carpeta = os.path.join(res, f'mipmap-{nombre}')
        t = int(48 * f)
        guardar(icono(t, 0.92, True), os.path.join(carpeta, 'ic_launcher.png'))
        # Redondo: fondo celeste en círculo
        r = icono(t, 0.80, False, abajo=None)
        m = Image.new('L', (t, t), 0); ImageDraw.Draw(m).ellipse([0, 0, t - 1, t - 1], fill=255)
        r.putalpha(m)
        guardar(r, os.path.join(carpeta, 'ic_launcher_round.png'))
        # Ícono adaptable (Android 8+): solo las caras; el fondo celeste va en ic_launcher_background
        tf = int(108 * f)
        guardar(icono(tf, 0.62, False, fondo_transparente=True, abajo=None), os.path.join(carpeta, 'ic_launcher_foreground.png'))

    # Pantalla al abrir la app (splash): fondo oscuro del juego con el ícono al centro
    for carpeta in sorted(os.listdir(res)):
        ruta = os.path.join(res, carpeta, 'splash.png')
        if not carpeta.startswith('drawable') or not os.path.isfile(ruta):
            continue
        ancho, alto = Image.open(ruta).size
        s = Image.new('RGBA', (ancho, alto), (26, 26, 46, 255))
        t = int(min(ancho, alto) * 0.42)
        ic = icono(t, 0.94, True, abajo=0.0)
        s.alpha_composite(ic, ((ancho - t) // 2, (alto - t) // 2))
        guardar(s.convert('RGB'), ruta)
