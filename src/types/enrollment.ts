export type EnrollmentStatus = 'pending' | 'confirmed' | 'cancelled'

export interface Enrollment {
  id: string
  student_name: string
  email: string
  workshop: string
  status: EnrollmentStatus
  created_at: Date
}

/** Type for creating a new enrollment (before it's added to the system) */
export type NewEnrollment = Omit<Enrollment, 'id' | 'created_at' | 'status'> & {
  id: string
  status: 'pending'
  created_at: Date
}

/** Type guard to validate if an object is a valid Enrollment */
export function isEnrollment(obj: unknown): obj is Enrollment {
  if (typeof obj !== 'object' || obj === null) return false
  
  const record = obj as Record<string, unknown>
  
  return (
    typeof record.id === 'string' &&
    typeof record.student_name === 'string' &&
    typeof record.email === 'string' &&
    typeof record.workshop === 'string' &&
    (record.status === 'pending' || record.status === 'confirmed' || record.status === 'cancelled') &&
    record.created_at instanceof Date
  )
}

/** Type guard to validate an array of Enrollments */
export function isEnrollmentArray(arr: unknown): arr is Enrollment[] {
  return Array.isArray(arr) && arr.every(isEnrollment)
}

