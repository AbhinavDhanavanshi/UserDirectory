import { useEffect } from "react"
import type { User } from "../types/User"

interface UserModalProps {
  user: User
  onClose: () => void
}

const UserModal = ({ user, onClose }: UserModalProps) => {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  const initials = user.name
    .split(" ")
    .map(n => n[0])
    .slice(0, 2)
    .join("")

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/40 backdrop-blur-sm
      "
      onClick={onClose}
    >
      <div
  onClick={e => e.stopPropagation()}
  tabIndex={-1}
  className="
    bg-white w-full max-w-lg
    rounded-2xl shadow-xl
    animate-modal
    focus:outline-none
    focus-visible:ring-2
    focus-visible:ring-blue-500
    focus-visible:ring-offset-2
  "
>

        {/* Header */}
        <div className="relative px-6 pt-6 pb-4 border-b">
          <button
            onClick={onClose}
            className="
              absolute top-4 right-4
              text-gray-400 hover:text-red-600
              transition transform hover:scale-110
              hover:cursor-pointer
            "
          >
            ✕
          </button>

          <div className="flex items-center gap-4">
            <div className="
              w-14 h-14 shrink-0
              rounded-full bg-gradient-to-br
              from-blue-500 to-indigo-600
              text-white font-semibold text-lg
              flex items-center justify-center
            ">
              {initials}
            </div>

            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-gray-800 truncate">
                {user.name}
              </h2>
              <p className="text-sm text-gray-500 truncate">
                {user.email}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-5 text-sm text-gray-700">
          {/* Contact */}
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
              Contact
            </p>
            <div className="space-y-1">
              <p>📞 <span className="font-medium">{user.phone}</span></p>
              <p>
                🌐{" "}
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {user.website}
                </a>
              </p>
            </div>
          </div>

          {/* Work */}
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
              Work
            </p>
            <p>🏢 <span className="font-medium">{user.company.name}</span></p>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
              Address
            </p>
            <p>
              📍 {user.address.street}, {user.address.city}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserModal
