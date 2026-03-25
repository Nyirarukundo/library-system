import { Link } from "react-router-dom";
import { useBlog } from "../Context/BlogContext";

export default function Blog() {
  const { posts } = useBlog();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-amber-900 mb-6">📚 Book Collection</h1>
          
          {/* Filters */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block font-bold text-gray-700 mb-2">Category</label>
                <select className="w-full border border-gray-300 rounded-lg p-2">
                  <option>All Categories</option>
                  <option>Fiction</option>
                  <option>Science</option>
                  <option>History</option>
                  <option>Self-Help</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">Book Age</label>
                <select className="w-full border border-gray-300 rounded-lg p-2">
                  <option>All</option>
                  <option>New Releases</option>
                  <option>Classics</option>
                  <option>Last Year</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">Format</label>
                <select className="w-full border border-gray-300 rounded-lg p-2">
                  <option>All Formats</option>
                  <option>E-book Only</option>
                  <option>Audio Only</option>
                  <option>Both</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">Sort By</label>
                <select className="w-full border border-gray-300 rounded-lg p-2">
                  <option>Newest</option>
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Rating</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="h-48 bg-linear-to-r from-amber-400 to-yellow-400 relative">
                <div className="absolute top-2 right-2 bg-amber-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                  New
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 mb-3">Author: John Doe</p>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600 ml-2">(245 reviews)</span>
                </div>

                {/* Price & Features */}
                <div className="bg-amber-50 p-3 rounded-lg mb-4">
                  <p className="font-bold text-amber-900 mb-2">10,390 RWF</p>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>📖 Read Online</p>
                    <p>⬇️ Download</p>
                    <p>🎧 Audiobook Available</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 text-sm">{post.content.slice(0,80)}...</p>
                <Link to={`/Blogs/${post.id}`} className="inline-block w-full text-center bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 rounded-lg transition">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
