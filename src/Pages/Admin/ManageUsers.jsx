import { useState } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function ManageUsers() {
  const { users, deleteUser, addUser } = useBlog();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", plan: "Free" });

  const handleAddUser = () => {
    if (formData.name && formData.email) {
      addUser(formData);
      setFormData({ name: "", email: "", plan: "Free" });
      setShowForm(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900">👥 Manage Users</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            {showForm ? "Cancel" : "+ Add New User"}
          </button>
        </div>

        {/* Add User Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-amber-900 mb-6">Add New User</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <input 
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              />
              <input 
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              />
              <select 
                value={formData.plan}
                onChange={(e) => setFormData({...formData, plan: e.target.value})}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              >
                <option>Free</option>
                <option>Premium</option>
                <option>Pro</option>
              </select>
            </div>
            <button 
              onClick={handleAddUser}
              className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              Add User
            </button>
          </div>
        )}

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-amber-700 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Plan</th>
                <th className="px-6 py-3 text-left">Join Date</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No users found</td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-gray-700">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        user.plan === 'Pro' ? 'bg-purple-100 text-purple-800' :
                        user.plan === 'Premium' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{user.joinDate}</td>
                    <td className="px-6 py-4 text-center space-x-3">
                      <Link to={`/Admin/manage-access`} className="text-green-600 hover:text-green-800 font-semibold text-sm">
                        Grant Access
                      </Link>
                      <button 
                        onClick={() => deleteUser(user.id)}
                        className="text-red-600 hover:text-red-800 font-semibold text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Link to="/Admin/Dashboard" className="inline-block mt-6 bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-6 rounded-lg transition">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
