import { Link, useNavigate } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function AdminPanel() {
  const { posts, users, bookAccess, logout } = useBlog();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Admin Header */}
      <div className="bg-linear-to-r from-amber-900 to-amber-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">⚙️ Admin Control Panel</h1>
            <p className="text-amber-200 text-sm">BookVerse Library Management System</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-linear-to-br from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-100 text-sm font-bold mb-2">📚 Total Books</h3>
            <p className="text-5xl font-bold">{posts.length}</p>
            <p className="text-blue-100 text-xs mt-2">Available for users</p>
          </div>

          <div className="bg-linear-to-br from-green-600 to-green-700 text-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-100 text-sm font-bold mb-2">👥 Total Users</h3>
            <p className="text-5xl font-bold">{users.length}</p>
            <p className="text-green-100 text-xs mt-2">{users.filter(u => u.plan !== 'Free').length} Premium users</p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-100 text-sm font-bold mb-2">🔐 Access Grants</h3>
            <p className="text-5xl font-bold">{bookAccess.length}</p>
            <p className="text-purple-100 text-xs mt-2">Active access assignments</p>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-orange-700 text-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-100 text-sm font-bold mb-2">💰 Revenue Potential</h3>
            <p className="text-5xl font-bold">{(users.filter(u => u.plan === 'Premium').length * 10390 + users.filter(u => u.plan === 'Pro').length * 20780).toLocaleString()}</p>
            <p className="text-orange-100 text-xs mt-2">Monthly estimate (RWF)</p>
          </div>
        </div>

        {/* Management Modules */}
        <h2 className="text-2xl font-bold text-white mb-8">Management Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Book Management */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">📚 Book Management</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-6">Manage your entire book catalog, add new titles, edit details, and remove books from the system.</p>
              <div className="space-y-3">
                <Link to="/Admin/manage-books" className="block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  View All Books ({posts.length})
                </Link>
                <Link to="/Admin/create" className="block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  + Add New Book
                </Link>
              </div>
            </div>
          </div>

          {/* User Management */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">👥 User Management</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-6">Create new user accounts, manage user profiles, update subscription plans, and handle user deletions.</p>
              <div className="space-y-3">
                <Link to="/Admin/manage-users" className="block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  Manage Users ({users.length})
                </Link>
                <Link to="/Admin/manage-users" className="block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  + Add New User
                </Link>
              </div>
            </div>
          </div>

          {/* Access Control */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">🔐 Access Control</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-6">Grant users access to specific books after payment verification, set expiry dates, and revoke access when needed.</p>
              <div className="space-y-3">
                <Link to="/Admin/manage-access" className="block bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  Manage Access ({bookAccess.length})
                </Link>
                <Link to="/Admin/manage-access" className="block bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  🔒 Grant New Access
                </Link>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-4">
              <h3 className="text-2xl font-bold text-white">⚙️ Site Settings</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-6">Update site branding, pricing plans, contact info, and book categories anytime without code changes.</p>
              <div className="space-y-3">
                <Link to="/Admin/settings" className="block bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg text-center transition">
                  ⚙️ Configure Settings
                </Link>
                <p className="text-gray-400 text-xs text-center">Changes apply instantly across the site</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <h2 className="text-2xl font-bold text-white mb-8">Quick Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Books Overview */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              📖 Books by Category
            </h3>
            <div className="space-y-3">
              {['Fiction', 'Science', 'History', 'Self-Help', 'Technology', 'Other'].map(cat => {
                const count = posts.filter(p => p.category === cat).length;
                return (
                  <div key={cat} className="flex justify-between items-center">
                    <span className="text-gray-300">{cat}</span>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-bold">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Users Overview */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              👤 Users by Plan
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Free Plan</span>
                <span className="bg-gray-600 text-white px-3 py-1 rounded-full font-bold">
                  {users.filter(u => u.plan === 'Free').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Premium Plan</span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-bold">
                  {users.filter(u => u.plan === 'Premium').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Pro Plan</span>
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full font-bold">
                  {users.filter(u => u.plan === 'Pro').length}
                </span>
              </div>
              <div className="border-t border-gray-700 pt-3 flex justify-between items-center font-bold">
                <span className="text-white">Total Users</span>
                <span className="bg-green-600 text-white px-3 py-1 rounded-full">
                  {users.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Features */}
        <h2 className="text-2xl font-bold text-white mb-8 mt-12">Core Features</h2>
        <div className="bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">📚</span>
              <div>
                <h4 className="text-white font-bold mb-1">Full Book CRUD</h4>
                <p className="text-gray-400 text-sm">Create, read, update, and delete books with detailed metadata</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">👥</span>
              <div>
                <h4 className="text-white font-bold mb-1">User Management</h4>
                <p className="text-gray-400 text-sm">Add users, assign plans, manage subscriptions</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🔐</span>
              <div>
                <h4 className="text-white font-bold mb-1">Access Control</h4>
                <p className="text-gray-400 text-sm">Grant/revoke read, download, and audio access with expiry dates</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">📊</span>
              <div>
                <h4 className="text-white font-bold mb-1">Analytics</h4>
                <p className="text-gray-400 text-sm">Real-time stats on books, users, and revenue potential</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">💳</span>
              <div>
                <h4 className="text-white font-bold mb-1">Subscription Plans</h4>
                <p className="text-gray-400 text-sm">Free, Premium (10,390 RWF), and Pro (20,780 RWF) plans</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🎯</span>
              <div>
                <h4 className="text-white font-bold mb-1">Multiple Formats</h4>
                <p className="text-gray-400 text-sm">Support for read online, downloads, and audiobooks</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400">
          <p>BookVerse Admin Control Panel • All operations are logged and secured</p>
          <p className="text-sm mt-2">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}
