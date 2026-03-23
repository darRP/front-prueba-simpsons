# Frontend (React + Vite)

Acá está la **parte visual** de la app: lo que abres en el navegador. Está hecha con React, armada con Vite (arranque rápido) y React Router para moverte entre pantallas sin recargar toda la página.

---

## ¿Qué hace esta app?

Te deja **ver listas** de personajes, locaciones y episodios de Los Simpsons (con paginación) y **entrar al detalle** de cada uno. Las fotos vienen del CDN oficial de la API; los **datos en JSON** siempre pasan por tu backend (BFF), no directo desde el navegador a la API externa.

---

## Por qué está hecho así

- **Vite** — El servidor de desarrollo es liviano y el *hot reload* es casi instantáneo. Para una SPA como esta, sobra.
- **React Router** — Las rutas (`/characters`, `/episodes/1`, etc.) cambian el contenido sin pedir de nuevo el HTML completo: se siente como una app, no como un sitio de los 90.
- **Paginación en la URL (`?page=`)** — Puedes compartir el link o volver atrás con el botón del navegador y seguir en la misma página de resultados. Es un detalle de UX que a mucha gente le gusta en revisiones de código.

---

## Antes de arrancar

1. **Node.js** 20+ instalado.
2. El **backend** corriendo (desde `../backend` con `npm run start:dev`). Sin eso, la app carga pero las listas van a fallar al pedir datos.

---

## Primera vez

```bash
cd frontend
npm install
npm run dev
```

Vite te va a mostrar una URL, casi siempre **http://localhost:5173**. Abrila en el navegador.

---

## Comandos útiles

| Comando | Para qué |
|---------|----------|
| `npm run dev` | Desarrollo local con recarga automática. |
| `npm run build` | Genera la versión optimizada en `dist/` (TypeScript + empaquetado). |
| `npm run preview` | Serví localmente lo que salió del `build` (útil para probar producción antes de subir). |
| `npm run lint` | Revisa reglas de ESLint en el proyecto. |

---

## ¿De dónde saca la URL del API?

En `src/api/client.ts` está definida la base del BFF, por defecto `http://localhost:3000`.

**Por qué fija y no en `.env` del front:** para una prueba local es lo más directo: clonás, levantás back y front, y funciona. Si más adelante deployás en otro dominio, lo natural es pasar eso a una variable tipo `VITE_API_URL` y leerla con `import.meta.env`.

---

## Recorrido por `src/`

- **`main.tsx`** — Monta React y envuelve todo con `BrowserRouter` para que el router funcione.
- **`App.tsx`** — Rutas principales y la barra de navegación.
- **`pages/`** — Una vista por recurso: listas y detalles de personajes, locaciones y episodios.
- **`components/`** — Piezas reutilizables: tarjetas, paginación, bloques de “primera aparición”, etc.
- **`api/`** — Llamadas al BFF (`client.ts` + `simpsonsApi.ts`).
- **`hooks/usePageQuery.ts`** — Sincroniza el número de página con `?page=` en la URL.
- **`utils/cdnImageUrl.ts`** — Arma la URL de imágenes según el patrón del CDN (`/200/...`, `/500/...`, etc.).
- **`types/simpsons.ts`** — Tipos TypeScript alineados con lo que devuelve el BFF / la API.

---

## Imágenes

Las rutas tipo `/character/1.webp` no se pegan solas al dominio de la API JSON: van al **CDN** con tamaño en la ruta, por ejemplo:

`https://cdn.thesimpsonsapi.com/500/character/1.webp`

Eso está centralizado en `cdnImageUrl` para no repetir lógica en cada `<img>`.

---

## Si algo falla

- **Pantalla en blanco o errores de red** — ¿Está el backend en marcha? Abrí `http://localhost:3000/characters?page=1` en el navegador; si no responde, el problema está antes que React.
- **CORS** — Lo arregla el backend (`CORS_ORIGIN`). El front no puede “forzar” CORS desde el cliente.
- **Imágenes rotas** — Revisá que la URL siga el formato con tamaño (`/200/`, `/500/`…). Si la API o el CDN cambian, el lugar a tocar es `cdnImageUrl.ts`.
