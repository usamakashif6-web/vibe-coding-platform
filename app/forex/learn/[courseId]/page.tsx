'use client'

import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getCourse } from '@/lib/forex/courses'
import { useCourseProgress } from '@/lib/forex/use-course-progress'
import { CheckCircle2, Circle, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const course = getCourse(courseId)
  const { isLessonComplete, completedCount, hasCertificate } = useCourseProgress()

  if (!course) notFound()

  const done = completedCount(course.id)
  const allDone = done === course.lessons.length

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <PageHeader emoji={course.emoji} title={course.title} description={course.summary} />

      <div className="space-y-2 mb-4">
        {course.lessons.map((lesson, i) => {
          const complete = isLessonComplete(course.id, lesson.id)
          return (
            <Link key={lesson.id} href={`/forex/learn/${course.id}/${lesson.id}`}>
              <Card className="flex-row items-center justify-between py-3 hover:border-ring transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  {complete ? <CheckCircle2 className="size-4 text-emerald-500" /> : <Circle className="size-4 text-muted-foreground" />}
                  <span className={cn('text-sm', complete && 'text-muted-foreground')}>{i + 1}. {lesson.title}</span>
                </div>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Card>
            </Link>
          )
        })}
      </div>

      <Card className={cn('items-center text-center py-6', allDone && 'border-ring')}>
        <p className="text-sm text-muted-foreground mb-2">
          {allDone ? 'All lessons complete — take the quiz to earn your certificate.' : `Complete all lessons to unlock the quiz (${done}/${course.lessons.length}).`}
        </p>
        <Link href={`/forex/learn/${course.id}/quiz`}>
          <Button disabled={!allDone}>
            {hasCertificate(course.id) ? 'Retake Quiz' : 'Take Quiz'}
          </Button>
        </Link>
      </Card>
    </div>
  )
}
