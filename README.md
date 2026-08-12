# Proyecto Trig — MVP

Primera versión funcional de una plataforma modular de microlecciones interactivas de trigonometría.

## Incluye

- Página inicial responsive.
- Lección 1: **¿Qué lado es cuál?**
- Triángulo SVG interactivo.
- Cambio de ángulo de referencia.
- Ejercicios con diferentes orientaciones.
- Pistas y retroalimentación progresiva.
- Puente hacia la invariancia de razones.
- Progreso local sin cuentas ni nombres.
- Registro anónimo local de intentos/pistas preparado para reemplazarse luego por una base de datos.
- Motor de lecciones modular y ruta dinámica.

## Ejecutar en VS Code

Necesitas Node.js instalado.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Construcción de producción

```bash
npm run build
npm start
```

## Railway

1. Sube esta carpeta a un repositorio de GitHub.
2. Crea un proyecto en Railway conectado a ese repositorio.
3. Railway detectará Next.js mediante `package.json`.
4. Build command: `npm run build`.
5. Start command: `npm start`.

No se requieren variables de entorno en esta versión.

## Arquitectura

```text
app/
  page.tsx                    inicio
  lecciones/[slug]/page.tsx  ruta genérica para TODAS las lecciones

components/
  lesson/
    LessonEngine.tsx          navegación, progreso y eventos
    BlockRenderer.tsx         decide qué componente representa cada bloque
    blocks/                   interacciones reutilizables
  math/
    InteractiveTriangle.tsx  componente matemático reutilizable

lib/
  lessons/
    types.ts                  contrato de una lección
    registry.ts               catálogo de lecciones disponibles
    trigonometria/            contenido de cada lección
  analytics/
    localAnalytics.ts         adaptador de analítica actual
```

Lee `docs/ADDING_LESSONS.md` antes de crear la Lección 2.
