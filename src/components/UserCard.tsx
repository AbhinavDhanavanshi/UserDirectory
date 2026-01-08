import type { User } from "../types/User";

interface UserCardProps {
  user: User;
  onClick: () => void;
}

const UserCard = ({ user, onClick }: UserCardProps) => {
  const getInitials = (name: string) => {
    const ignored = ["jr", "sr", "ii", "iii", "iv", "v"];

    const parts = name
      .split(" ")
      .filter((part) => !ignored.includes(part.toLowerCase()));

    if (parts.length === 1) {
      return parts[0][0];
    }

    return `${parts[0][0]}${parts[parts.length - 1][0]}`;
  };

  const initials = getInitials(user.name);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition"
    >
      <div className="flex items-center gap-4">
        <div
          className="
      w-12 h-12 shrink-0
      rounded-full bg-blue-600
      text-white text-sm
      flex items-center justify-center
      font-semibold
    "
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <h2
            className="text-lg font-semibold text-gray-800 truncate"
            title={user.name}
          >
            {user.name}
          </h2>

          <p className="text-sm text-gray-500 truncate">{user.email}</p>
        </div>
      </div>

      <p className="text-sm text-gray-600 mt-3">📞 {user.phone}</p>
    </div>
  );
};

export default UserCard;
