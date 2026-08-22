import { notFound } from "next/navigation";
import { allLessons, getLesson } from "@/data/curriculum";
import { LessonPlayer } from "@/components/LessonPlayer";

export function generateStaticParams() {
  return allLessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  if (!lesson) notFound();
  return (
    <div className="pt-4">
      <LessonPlayer lesson={lesson} />
    </div>
  );
}
