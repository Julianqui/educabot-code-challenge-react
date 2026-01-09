import type { Enrollment, EnrollmentStatus } from '../types/enrollment'
import { isEnrollmentArray } from '../types/enrollment'

export const mockEnrollments: Enrollment[] = [
  {
    id: "1",
    student_name: "Juan Perez",
    email: "juan.perez@example.com",
    workshop: "React Basics",
    status: "confirmed" as EnrollmentStatus,
    created_at: new Date("2024-11-20T10:00:00Z"),
  },
  {
    id: "2",
    student_name: "Maria Garcia",
    email: "maria.garcia@example.com",
    workshop: "Advanced TypeScript",
    status: "pending" as EnrollmentStatus,
    created_at: new Date("2024-11-21T14:30:00Z"),
  },
  {
    id: "3",
    student_name: "Carlos Lopez",
    email: "carlos.lopez@example.com",
    workshop: "Node.js Fundamentals",
    status: "cancelled" as EnrollmentStatus,
    created_at: new Date("2024-11-22T09:15:00Z"),
  },
  {
    id: "4",
    student_name: "Ana Martinez",
    email: "ana.martinez@example.com",
    workshop: "React Basics",
    status: "pending" as EnrollmentStatus,
    created_at: new Date("2024-11-23T16:45:00Z"),
  },
]

export const fetchEnrollments = (): Promise<Enrollment[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = [...mockEnrollments]
      if (isEnrollmentArray(data)) {
        resolve(data)
      } else {
        reject(new Error('Invalid enrollment data received'))
      }
    }, 800)
  })
}
