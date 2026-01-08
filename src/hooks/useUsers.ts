import { useEffect, useState } from "react"
import type { User } from "../types/User"

const API_URL = "https://jsonplaceholder.typicode.com/users"
const LOCAL_STORAGE_KEY = "custom_users"

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error()

        const apiUsers: User[] = await res.json()
        const localUsers: User[] = JSON.parse(
          localStorage.getItem(LOCAL_STORAGE_KEY) || "[]"
        )

        setUsers([...localUsers, ...apiUsers])
      } catch {
        setError("Failed to fetch users")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  useEffect(() => {
    const localUsers = users.filter(user => user.id > 1000)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localUsers))
  }, [users])

  return { users, setUsers, loading, error }
}
