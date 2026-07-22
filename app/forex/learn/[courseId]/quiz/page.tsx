'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/forex/calculators/shared'
import { getCourse } from '@/lib/forex/courses'
import { useCourseProgress } from '@/lib/forex/use-course-progress'
import { useLocalStorageState } from '@/lib/forex/use-local-storage-state'
import { Certificate } from '@/components/forex/certificate'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'lucide-react'

const PASS_THRESHOLD = 70

export default function QuizPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const course = getCourse(courseId)
  const { awardCertificate } = useCourseProgress()
  const [traderName, setTraderName] = useLocalStorageState('forex-trader-name', '')
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)

  if (!course) notFound()

  const total = course.quiz.length
  const correctCount = course.quiz.reduce(
    (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
    0
  )
  const score = total ? Math.round((correctCount / total) * 100) : 0
  const passed = score >= PASS_THRESHOLD
  const allAnswered = Object.keys(answers).length === total

  function submit() {
    setSubmitted(true)
    if (score >= PASS_THRESHOLD) {
      awardCertificate({
        courseId: course!.id,
        courseTitle: course!.title,
        earnedAt: new Date().toISOString(),
        score,
      })
    }
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <Link href={`/forex/learn/${course.id}`} className="text-xs text-muted-foreground hover:underline flex items-center gap-1 mb-4">
        <ArrowLeft className="size-3" /> {course.title}
      </Link>
      <PageHeader emoji="🧠" title={`${course.title} Quiz`} description={`Score ${PASS_THRESHOLD}%+ to earn your certificate.`} />

      {!submitted ? (
        <div className="space-y-4">
          {course.quiz.map((q, qi) => (
            <Card key={qi}>
              <p className="text-sm font-medium">{qi + 1}. {q.question}</p>
              <div className="space-y-1.5">
                {q.options.map((opt, oi) => (
                  <label
                    key={oi}
                    className={cn(
                      'flex items-center gap-2 text-sm rounded-md border border-border px-3 py-2 cursor-pointer hover:border-ring transition-colors',
                      answers[qi] === oi && 'border-ring bg-accent'
                    )}
                  >
                    <input
                      type="radio"
                      name={`q-${qi}`}
                      checked={answers[qi] === oi}
                      onChange={() => setAnswers({ ...answers, [qi]: oi })}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </Card>
          ))}
          <Button onClick={submit} disabled={!allAnswered} className="w-full">
            Submit Quiz
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Card className={cn('items-center text-center py-6', passed ? 'border-emerald-500/60' : 'border-destructive/60')}>
            <p className="text-3xl font-bold">{score}%</p>
            <p className={cn('font-semibold', passed ? 'text-emerald-500' : 'text-destructive')}>
              {passed ? '✅ Passed' : `❌ Not yet — need ${PASS_THRESHOLD}%`}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{correctCount}/{total} correct</p>
            {!passed && (
              <Button variant="outline" size="sm" className="mt-3" onClick={() => { setSubmitted(false); setAnswers({}) }}>
                Retry Quiz
              </Button>
            )}
          </Card>

          {passed && (
            <Card>
              <Field label="Name for your certificate">
                <Input value={traderName} onChange={(e) => setTraderName(e.target.value)} placeholder="Your name" />
              </Field>
              <Certificate
                traderName={traderName || 'Trader'}
                courseTitle={course.title}
                date={new Date().toLocaleDateString()}
                score={score}
              />
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
