import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function Dashboard() {
  const { posts, users, bookAccess } = useBlog();

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-amber-900 mb-12">📊 Admin Dashboard</h1>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-600 text-sm font-bold">Total Books</h3>
            <p className="text-4xl font-bold text-amber-700 mt-2">{posts.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-600 text-sm font-bold">Total Users</h3>
            <p className="text-4xl font-bold text-amber-700 mt-2">{users.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-600 text-sm font-bold">Active Access Grants</h3>
            <p className="text-4xl font-bold text-amber-700 mt-2">{bookAccess.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-gray-600 text-sm font-bold">Premium Users</h3>
            <p className="text-4xl font-bold text-amber-700 mt-2">{users.filter(u => u.plan === 'Premium').length}</p>
          </div>
        </div>

        {/* Admin Options */}
        <h2 className="text-2xl font-bold text-amber-900 mb-6">Management Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/Admin/manage-books" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <p className="text-5xl mb-4">📚</p>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Manage Books</h3>
            <p className="text-gray-600 text-sm">Add, edit, delete books</p>
          </Link>

          <Link to="/Admin/create" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <p className="text-5xl mb-4">➕</p>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Add New Book</h3>
            <p className="text-gray-600 text-sm">Create a new book entry</p>
          </Link>

          <Link to="/Admin/manage-users" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <p className="text-5xl mb-4">👥</p>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Manage Users</h3>
            <p className="text-gray-600 text-sm">Add, edit, delete users</p>
          </Link>

          <Link to="/Admin/manage-access" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <p className="text-5xl mb-4">🔐</p>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Manage Access</h3>
            <p className="text-gray-600 text-sm">Grant/revoke book access</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
