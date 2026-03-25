import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 to-yellow-100">
      {/* Hero Section */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-amber-900 mb-4">📚 BookVerse</h1>
          <p className="text-2xl text-gray-700 mb-2">Your Gateway to Unlimited Books</p>
          <p className="text-lg text-gray-600 mb-8">Read Online • Download • Listen to Audio • Explore All Categories</p>
          <Link to="/Blogs" className="inline-block bg-amber-700 hover:bg-amber-800 text-white font-bold py-4 px-10 rounded-lg transition text-lg">
            Browse Books Now
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-amber-900 text-center mb-12">Why Choose BookVerse?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-linear-to-br from-amber-50 to-yellow-50 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-3">📖 Read Online</h3>
              <p className="text-gray-700">Access thousands of books directly in your browser</p>
            </div>
            <div className="bg-linear-to-br from-amber-50 to-yellow-50 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-3">⬇️ Download</h3>
              <p className="text-gray-700">Download books for offline reading anytime, anywhere</p>
            </div>
            <div className="bg-linear-to-br from-amber-50 to-yellow-50 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-3">🎧 Audio Books</h3>
              <p className="text-gray-700">Listen to professional narrations of your favorite books</p>
            </div>
            <div className="bg-linear-to-br from-amber-50 to-yellow-50 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-3">🏷️ Affordable Plans</h3>
              <p className="text-gray-700">Flexible pricing for every reader and budget</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-amber-900 text-center mb-12">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-amber-900 mb-3">Free</h3>
              <p className="text-3xl font-bold text-amber-700 mb-6">0 RWF<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 mb-6 space-y-3">
                <li>✓ Browse all books</li>
                <li>✓ Read sample chapters</li>
                <li>✓ Limited to 1 book/month</li>
              </ul>
              <button className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800">Get Started</button>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center border-2 border-amber-700 transform scale-105">
              <div className="bg-amber-700 text-white py-2 rounded mb-3 font-bold">POPULAR</div>
              <h3 className="text-2xl font-bold text-amber-900 mb-3">Premium</h3>
              <p className="text-3xl font-bold text-amber-700 mb-6">10,390 RWF<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 mb-6 space-y-3">
                <li>✓ Read unlimited books</li>
                <li>✓ Download up to 20 books</li>
                <li>✓ Listen to audiobooks</li>
                <li>✓ Ad-free reading</li>
              </ul>
              <button className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800">Subscribe Now</button>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-amber-900 mb-3">Pro</h3>
              <p className="text-3xl font-bold text-amber-700 mb-6">20,780 RWF<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 mb-6 space-y-3">
                <li>✓ All Premium features</li>
                <li>✓ Download unlimited</li>
                <li>✓ Family sharing (5 users)</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800">Subscribe Now</button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-amber-900 text-center mb-12">Explore Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Fiction', 'Science', 'History', 'Self-Help', 'Technology', 'Romance', 'Mystery', 'Biography'].map((cat, i) => (
              <div key={i} className="bg-amber-100 hover:bg-amber-200 p-6 rounded-lg text-center cursor-pointer transition">
                <p className="text-lg font-bold text-amber-900">{cat}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
