import { useState } from "react";
import SearchBar from "../components/SearchBar";
import UserList from "../components/UserList";
import UserModal from "../components/UserModal";
import AddUserModal from "../components/AddUserModal";
import { useUsers } from "../hooks/useUsers";
import type { User } from "../types/User";
import Loader from "../components/Loader";

const Home = () => {
  const { users, setUsers, loading, error } = useUsers();
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (loading) return <Loader />;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  const filteredUsers = users
    .filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const handleAddUser = (user: User) => {
    setUsers((prev) => [user, ...prev]);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4 hover:cursor-pointer">
        <h1 className="text-2xl font-bold">User Directory</h1>
        <button
          onClick={() => setShowAddUser(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 hover:cursor-pointer hover:scale-105 transition-transform"
        >
          + Add User
        </button>
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} users={users} />

      <UserList users={filteredUsers} onUserClick={setSelectedUser} />

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}

      {showAddUser && (
        <AddUserModal
          onAddUser={handleAddUser}
          onClose={() => setShowAddUser(false)}
        />
      )}
    </div>
  );
};

export default Home;
