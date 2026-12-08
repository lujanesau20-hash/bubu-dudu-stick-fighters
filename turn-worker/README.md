# turn-worker

Worker de Cloudflare que entrega al juego credenciales TURN de corta duración (6 h) de **Cloudflare Realtime TURN**.

- **Petición:** `GET` desde `https://lujanesau20-hash.github.io` (la web) o `https://localhost` (la app de Android, desde v1.26). Ver `ORIGENES_PERMITIDOS` en `wrangler.toml`.
- **Respuesta:** solo el arreglo `iceServers` (STUN + TURN de Cloudflare).
- **Límite:** 30 peticiones por minuto por IP. Las credenciales se reutilizan 30 minutos.
- **Secretos requeridos** (se agregan a mano, nunca en el código):
  - `TURN_KEY_ID`
  - `TURN_KEY_API_TOKEN`

  Dónde: panel de Cloudflare → **Workers & Pages** → `bubududu-turn` → **Settings** → **Variables and Secrets** → **Add** → tipo **Secret**.
  Sin ellos, el Worker responde `503` y el juego sigue funcionando solo con STUN.

## Desplegar
```bash
cd turn-worker
npx wrangler login
npx wrangler deploy
```

## Permitir la app de Android (v1.26)
La app de Android carga el juego desde `https://localhost`, así que ese origen también debe estar permitido.
Forma fácil (sin instalar nada): panel de Cloudflare → **Workers & Pages** → `bubududu-turn` → **Settings** →
**Variables and Secrets** → editar `ORIGENES_PERMITIDOS` (tipo *Text*) y dejarla así:

```
https://lujanesau20-hash.github.io,https://localhost
```

→ **Deploy** / **Save**. Comprobar: en la app, crear una sala; el panel de depuración (5 toques en la esquina) debe decir que usa TURN.
Si no se cambia, la app igual juega en línea, pero solo con STUN (puede fallar en algunas redes móviles).

