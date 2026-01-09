import { useEffect, useState, useCallback, useMemo } from 'react'
import { fetchEnrollments } from '../api/enrollments'

export interface Enrollment {
  id: string
  student_name: string
  email: string
  workshop: string
  status: 'pending' | 'confirmed' | 'cancelled'
  created_at: Date
}

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    setLoading(true)
    fetchEnrollments()
      .then((data) => setEnrollments(data))
      .catch((err) => setError(err))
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

