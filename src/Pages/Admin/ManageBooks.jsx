import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function ManageBooks() {
  const { posts, deletePost } = useBlog();

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900">📚 Manage Books</h2>
          <Link to="/Admin/create" className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-6 rounded-lg transition">
            + Add New Book
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-amber-700 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Author</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Year</th>
                <th className="px-6 py-3 text-left">Price</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No books found</td>
                </tr>
              ) : (
                posts.map(post => (
                  <tr key={post.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-gray-900">{post.title}</td>
                    <td className="px-6 py-4 text-gray-700">{post.author || "N/A"}</td>
                    <td className="px-6 py-4 text-gray-700">{post.category || "N/A"}</td>
                    <td className="px-6 py-4 text-gray-700">{post.year || "N/A"}</td>
                    <td className="px-6 py-4 text-amber-700 font-bold">{post.price} RWF</td>
                    <td className="px-6 py-4 text-center space-x-3">
                      <Link to={`/Admin/edit/${post.id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
                        Edit
                      </Link>
                      <button 
                        onClick={() => deletePost(post.id)} 
                        className="text-red-600 hover:text-red-800 font-semibold"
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
