import { useParams, Link } from "react-router-dom";
import { useBlog } from "../Context/BlogContext";

export default function BlogDetail() {
  const { id } = useParams();
  const { posts } = useBlog();

  const post = posts.find(p => p.id == id);

  if (!post) return <div className="p-10 text-center">Book not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Book Header */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
            {/* Book Cover */}
            <div className="md:col-span-1">
              <div className="h-80 bg-linear-to-br from-amber-400 to-yellow-400 rounded-lg shadow-lg flex items-center justify-center">
                <p className="text-white text-2xl font-bold text-center px-4">Book Cover</p>
              </div>
            </div>

            {/* Book Info */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-amber-900 mb-4">{post.title}</h1>
              
              <div className="mb-6">
                <p className="text-lg text-gray-600 mb-2">
                  <span className="font-bold">Author:</span> John Doe
                </p>
                <p className="text-lg text-gray-600 mb-2">
                  <span className="font-bold">Published:</span> 2024
                </p>
                <p className="text-lg text-gray-600 mb-2">
                  <span className="font-bold">Category:</span> Fiction
                </p>
                <div className="flex items-center">
                  <span className="text-2xl text-yellow-400 mr-2">★★★★★</span>
                  <span className="text-gray-600">(245 reviews)</span>
                </div>
              </div>

              {/* Price & Features */}
              <div className="bg-amber-50 p-6 rounded-lg mb-6">
                <p className="text-4xl font-bold text-amber-700 mb-4">10,390 RWF</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">📖</span>
                    <div>
                      <p className="font-bold text-gray-800">Read Online</p>
                      <p className="text-sm text-gray-600">Available for Premium+</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">⬇️</span>
                    <div>
                      <p className="font-bold text-gray-800">Download PDF</p>
                      <p className="text-sm text-gray-600">Available for Premium+</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">🎧</span>
                    <div>
                      <p className="font-bold text-gray-800">Audiobook</p>
                      <p className="text-sm text-gray-600">12 hours narration</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 rounded-lg transition">
                    📖 Read Online Now
                  </button>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
                    ⬇️ Download Book
                  </button>
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition">
                    🎧 Listen to Audiobook
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-600">*Premium subscription required for full access</p>
            </div>
          </div>
        </div>

        {/* Book Description */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Book Description</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            {post.content}
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        {/* Additional Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-amber-900 mb-3">📊 Details</h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>Pages: 350</li>
              <li>Language: English</li>
              <li>File Size: 15.5 MB</li>
              <li>ISBN: 978-1234567890</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-amber-900 mb-3">📝 Reviews</h3>
            <p className="text-gray-600 text-sm mb-3">245 customer reviews</p>
            <div className="flex items-center">
              <span className="text-3xl text-yellow-400">★★★★★</span>
              <span className="ml-3 font-bold text-gray-800">4.8/5</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-amber-900 mb-3">🎯 Availability</h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>✓ E-book</li>
              <li>✓ Audiobook</li>
              <li>✓ Hardcover</li>
              <li>✓ Paperback</li>
            </ul>
          </div>
        </div>

        {/* Back Button */}
        <Link to="/Blogs" className="inline-block bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-8 rounded-lg transition">
          ← Back to Books
        </Link>
      </div>
    </div>
  );
}

