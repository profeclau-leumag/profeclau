import { notFound } from "next/navigation";
import LessonEngine from "@/components/lesson/LessonEngine";
import { getLesson } from "@/lib/lessons/registry";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  return <LessonEngine lesson={lesson} />;
}
