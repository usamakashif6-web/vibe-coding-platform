'use client'

import { useLocalStorageState } from './use-local-storage-state'
import type { Certificate } from './types'

type ProgressMap = Record<string, string[]>

export function useCourseProgress() {
  const [progress, setProgress] = useLocalStorageState<ProgressMap>('forex-course-progress', {})
  const [certificates, setCertificates] = useLocalStorageState<Certificate[]>('forex-certificates', [])

  function isLessonComplete(courseId: string, lessonId: string) {
    return progress[courseId]?.includes(lessonId) ?? false
  }

  function toggleLesson(courseId: string, lessonId: string) {
    setProgress((prev) => {
      const current = prev[courseId] ?? []
      const next = current.includes(lessonId)
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId]
      return { ...prev, [courseId]: next }
    })
  }

  function completedCount(courseId: string) {
    return progress[courseId]?.length ?? 0
  }

  function hasCertificate(courseId: string) {
    return certificates.some((c) => c.courseId === courseId)
  }

  function awardCertificate(cert: Certificate) {
    setCertificates((prev) => {
      if (prev.some((c) => c.courseId === cert.courseId)) return prev
      return [...prev, cert]
    })
  }

  return {
    progress,
    certificates,
    isLessonComplete,
    toggleLesson,
    completedCount,
    hasCertificate,
    awardCertificate,
  }
}
