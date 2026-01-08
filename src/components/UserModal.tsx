import type { User } from "../types/User"

interface UserModalProps {
  user: User
  onClose: () => void
}

const UserModal = ({ user, onClose }: UserModalProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">{user.name}</h2>

        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p>
            <span className="font-semibold">Phone:</span> {user.phone}
          </p>
          <p>
            <span className="font-semibold">Website:</span>{" "}
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {user.website}
            </a>
          </p>
          <p>
            <span className="font-semibold">Company:</span>{" "}
            {user.company.name}
          </p>
          <p>
            <span className="font-semibold">Address:</span>{" "}
            {user.address.street}, {user.address.city} - {user.address.zipcode}
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserModal
