import { ladosTrianguloLesson } from "@/lib/lessons/trigonometria/lados-triangulo";
import type { Lesson } from "@/lib/lessons/types";

const lessonRegistry: Record<string, Lesson> = {
  [ladosTrianguloLesson.slug]: ladosTrianguloLesson,
};

export function getLesson(slug: string): Lesson | undefined {
  return lessonRegistry[slug];
}

export function getAllLessons(): Lesson[] {
  return Object.values(lessonRegistry);
}
