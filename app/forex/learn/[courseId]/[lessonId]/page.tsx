'use client'

import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getCourse } from '@/lib/forex/courses'
import { useCourseProgress } from '@/lib/forex/use-course-progress'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>
}) {
  const { courseId, lessonId } = use(params)
  const course = getCourse(courseId)
  const lesson = course?.lessons.find((l) => l.id === lessonId)
  const { isLessonComplete, toggleLesson } = useCourseProgress()

  if (!course || !lesson) notFound()

  const index = course.lessons.findIndex((l) => l.id === lessonId)
  const prev = course.lessons[index - 1]
  const next = course.lessons[index + 1]
  const complete = isLessonComplete(course.id, lesson.id)

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <Link href={`/forex/learn/${course.id}`} className="text-xs text-muted-foreground hover:underline flex items-center gap-1 mb-4">
        <ArrowLeft className="size-3" /> {course.title}
      </Link>
      <PageHeader emoji={course.emoji} title={lesson.title} description={`Lesson ${index + 1} of ${course.lessons.length}`} />

      <Card className="mb-4">
        <div className="space-y-3 text-sm leading-relaxed">
          {lesson.content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </Card>

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Button
          variant={complete ? 'secondary' : 'default'}
          onClick={() => toggleLesson(course.id, lesson.id)}
        >
          <CheckCircle2 className="size-4" /> {complete ? 'Marked Complete' : 'Mark as Complete'}
        </Button>
        <div className="flex items-center gap-2">
          {prev && (
            <Link href={`/forex/learn/${course.id}/${prev.id}`}>
              <Button variant="outline" size="sm"><ArrowLeft className="size-4" /> Prev</Button>
            </Link>
          )}
          {next ? (
            <Link href={`/forex/learn/${course.id}/${next.id}`}>
              <Button variant="outline" size="sm">Next <ArrowRight className="size-4" /></Button>
            </Link>
          ) : (
            <Link href={`/forex/learn/${course.id}/quiz`}>
              <Button size="sm">Go to Quiz <ArrowRight className="size-4" /></Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
