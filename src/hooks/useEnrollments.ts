import { useEffect, useState, useCallback, useMemo } from 'react'
import { fetchEnrollments } from '../api/enrollments'
import type { Enrollment, EnrollmentStatus } from '../types/enrollment'

export type { Enrollment, EnrollmentStatus }

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)
  const [statusFilter, setStatusFilter] = useState<EnrollmentStatus | 'all'>('all')

  useEffect(() => {
    setLoading(true)
    fetchEnrollments()
      .then((data) => setEnrollments(data))
      .catch((err: Error) => setError(err))
      .finally(() => setLoading(false))
  }, [])

  const filteredEnrollments = useMemo(() => {
    if (statusFilter === 'all') {
      return enrollments
    }
    return enrollments.filter((e) => e.status === statusFilter)
  }, [statusFilter, enrollments])

  const addEnrollment = useCallback((enrollment: Enrollment) => {
    setEnrollments((prev) => [...prev, enrollment])
  }, [])

  const confirmEnrollment = useCallback((id: string) => {
    setEnrollments((prevEnrollments) =>
      prevEnrollments.map((enrollment) =>
        enrollment.id === id
          ? { ...enrollment, status: 'confirmed' as const }
          : enrollment
      )
    )
  }, [])

  return {
    enrollments: filteredEnrollments,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    addEnrollment,
    confirmEnrollment,
  }
}
