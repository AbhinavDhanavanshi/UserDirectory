import { useState } from "react"
import type { User } from "../types/User"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  users: User[]
}

const SearchBar = ({ value, onChange, users }: SearchBarProps) => {
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestions =
    value.trim().length === 0
      ? []
      : users
          .filter(user =>
            user.name.toLowerCase().includes(value.toLowerCase())
          )
          .slice(0, 5)

  return (
    <div className="relative mb-6">
      <input
        type="text"
        placeholder="Search by name or email..."
        value={value}
        onChange={e => {
          onChange(e.target.value)
          setShowSuggestions(true)
        }}
        onBlur={() => {
          // delay to allow click
          setTimeout(() => setShowSuggestions(false), 100)
        }}
        onFocus={() => value && setShowSuggestions(true)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {showSuggestions && suggestions.length > 0 && (
        <ul className="
          absolute z-10 mt-1 w-full
          bg-white border rounded-lg shadow-md
          overflow-hidden
        ">
          {suggestions.map(user => (
            <li
              key={user.id}
              onMouseDown={() => {
                onChange(user.name)
                setShowSuggestions(false)
              }}
              className="
                px-4 py-2 cursor-pointer
                hover:bg-gray-100
                text-sm
              "
            >
              {user.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SearchBar
