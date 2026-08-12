# Cómo agregar nuevas lecciones

El proyecto está diseñado para que las páginas no contengan contenido pedagógico específico. La ruta dinámica `app/lecciones/[slug]/page.tsx` carga cualquier lección desde el registro y la entrega al motor `LessonEngine`.

## 1. Crear un archivo de lección

Por ejemplo:

`lib/lessons/trigonometria/que-permanece.ts`

Debe exportar un objeto que cumpla el tipo `Lesson`.

```ts
import type { Lesson } from "@/lib/lessons/types";

export const quePermaneceLesson: Lesson = {
  slug: "que-permanece",
  course: "2° Medio",
  unit: "Razones trigonométricas",
  title: "¿Qué permanece?",
  subtitle: "...",
  estimatedMinutes: 20,
  blocks: [
    // bloques de la lección
  ],
};
```

## 2. Registrar la lección

En `lib/lessons/registry.ts`, importar la nueva lección y añadirla al objeto `lessonRegistry`.

Desde ese momento estará disponible en:

`/lecciones/que-permanece`

## 3. Reutilizar bloques existentes

Actualmente existen:

- `intro`: explicación breve o presentación de la idea.
- `triangle-select`: selección interactiva de lados del triángulo.
- `multiple-choice`: selección múltiple con retroalimentación.
- `ratio-compare`: comparación de razones en dos triángulos.
- `summary`: cierre y síntesis.

Una nueva lección puede combinar estos bloques sin crear nuevos componentes.

## 4. Cuando aparezca una interacción nueva

Si una futura lección necesita, por ejemplo, arrastrar un vértice y observar cómo cambia una razón:

1. Añadir el nuevo tipo al union `LessonBlock` en `lib/lessons/types.ts`.
2. Crear un componente en `components/lesson/blocks/`.
3. Añadir un caso en `components/lesson/BlockRenderer.tsx`.
4. Desde entonces cualquier lección podrá reutilizar ese nuevo bloque.

Este patrón evita que cada lección tenga su propia lógica duplicada.

## 5. Analítica desacoplada

`lib/analytics/localAnalytics.ts` es la única pieza que conoce `localStorage`.

Cuando se agregue Supabase o una API, se puede reemplazar este adaptador sin modificar los componentes de las lecciones.
