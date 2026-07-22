'use client'

import Link from 'next/link'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { COURSES } from '@/lib/forex/courses'
import { useCourseProgress } from '@/lib/forex/use-course-progress'

export default function LearnPage() {
  const { completedCount, hasCertificate } = useCourseProgress()

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <PageHeader emoji="📚" title="Complete Forex Course" description="16 modules from beginner to advanced — every lesson ends with a quiz and certificate." />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {COURSES.map((course) => {
          const done = completedCount(course.id)
          const pct = Math.round((done / course.lessons.length) * 100)
          return (
            <Link key={course.id} href={`/forex/learn/${course.id}`}>
              <Card className="h-full hover:border-ring transition-colors cursor-pointer gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{course.emoji} {course.title}</span>
                  <Badge variant="outline">{course.level}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{course.summary}</p>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{done}/{course.lessons.length} lessons</span>
                  {hasCertificate(course.id) && <span>🎓 Certified</span>}
                </div>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
