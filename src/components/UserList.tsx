import type { User } from "../types/User"

interface UserListProps {
  users: User[]
  onUserClick: (user: User) => void
}

const UserList = ({ users, onUserClick }: UserListProps) => {
  return (
    <div className="grid gap-4">
      {users.map(user => (
        <div
          key={user.id}
          onClick={() => onUserClick(user)}
          className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition"
        >
          <h2 className="text-lg font-semibold text-gray-800">
            {user.name}
          </h2>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-600">{user.phone}</p>
        </div>
      ))}
    </div>
  )
}

export default UserList
