import type { User } from "../types/User"
import UserCard from "./UserCard"

interface UserListProps {
  users: User[]
  onUserClick: (user: User) => void
}

const UserList = ({ users, onUserClick }: UserListProps) => {
  return (
    <div className="
      grid gap-4
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
    ">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onClick={() => onUserClick(user)}
        />
      ))}
    </div>
  )
}

export default UserList
