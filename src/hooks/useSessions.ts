import { useState } from "react"

export interface Session {
  id: string
  name: string
  startTime: Date
  endTime: Date
}

export const useSessions = () => {
  const [sessions, setSessions] = useState<Session[]>([])

  return { sessions, setSessions }
}
