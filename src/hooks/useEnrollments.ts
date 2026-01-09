import { useEffect, useState, useCallback, useMemo } from 'react'
import { fetchEnrollments } from '../api/enrollments'
import type { Enrollment, EnrollmentStatus } from '../types/enrollment'

export type { Enrollment, EnrollmentStatus }

export type StatusFilter = EnrollmentStatus | 'all'

export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')

  useEffect(() => {
    setLoading(true)
    fetchEnrollments()
      .then((data) => setEnrollments(data))
      .catch((err: Error) => setError(err))
      .finally(() => setLoading(false))
  }, [])

  const filteredEnrollments = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return enrollments.filter((enrollment) => {
      // Filtro por estado (si no es 'all')
      const matchesStatus = statusFilter === 'all' || enrollment.status === statusFilter

      // Filtro por texto (si no está vacío)
      const matchesSearch =
        normalizedQuery === '' ||
        enrollment.student_name.toLowerCase().includes(normalizedQuery) ||
        enrollment.email.toLowerCase().includes(normalizedQuery)

      // Ambos filtros deben cumplirse (AND)
      return matchesStatus && matchesSearch
    })
  }, [statusFilter, searchQuery, enrollments])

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
    searchQuery,
    setSearchQuery,
    addEnrollment,
    confirmEnrollment,
  }
}
