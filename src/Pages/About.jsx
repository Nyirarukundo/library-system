export default function About() {
  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 to-yellow-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-amber-900 mb-8">About BookVerse</h1>
        
        {/* Mission */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            BookVerse is revolutionizing how people read and access books. We believe everyone deserves unlimited access to knowledge, entertainment, and inspiration through reading.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Whether you prefer reading online, downloading for offline access, or listening to audiobooks, we provide flexible options to suit your lifestyle.
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-6">How BookVerse Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="font-bold text-amber-900 mb-2">Choose Your Format</h3>
              <p className="text-gray-700">Select from Reading Online, Downloading, or Audiobooks</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💳</div>
              <h3 className="font-bold text-amber-900 mb-2">Select a Plan</h3>
              <p className="text-gray-700">Pick Free, Premium, or Pro based on your needs</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="font-bold text-amber-900 mb-2">Enjoy Reading</h3>
              <p className="text-gray-700">Access thousands of books across all categories</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-6">Our Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">📖 Online Reading</h3>
              <p className="text-gray-700">Read any book directly in your browser with our smooth reading interface</p>
            </div>
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">⬇️ Download Books</h3>
              <p className="text-gray-700">Download books as PDF for offline reading on any device</p>
            </div>
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">🎧 Audiobooks</h3>
              <p className="text-gray-700">Listen to professional narrations while commuting or exercising</p>
            </div>
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">🏷️ Many Categories</h3>
              <p className="text-gray-700">Browse Fiction, Science, History, Self-Help, Technology, and more</p>
            </div>
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">📈 New & Old Books</h3>
              <p className="text-gray-700">Access latest bestsellers and timeless classic literature</p>
            </div>
            <div className="border-l-4 border-amber-700 pl-4">
              <h3 className="text-xl font-bold text-amber-900 mb-2">💰 Flexible Pricing</h3>
              <p className="text-gray-700">Plans starting from free to premium, with no hidden charges</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-amber-900 mb-6">Book Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '📖', name: 'Fiction' },
              { icon: '🔬', name: 'Science' },
              { icon: '📜', name: 'History' },
              { icon: '💪', name: 'Self-Help' },
              { icon: '💻', name: 'Technology' },
              { icon: '💕', name: 'Romance' },
              { icon: '🕵️', name: 'Mystery' },
              { icon: '👤', name: 'Biography' }
            ].map((cat, i) => (
              <div key={i} className="bg-amber-50 p-6 rounded-lg text-center">
                <p className="text-3xl mb-2">{cat.icon}</p>
                <p className="font-bold text-amber-900">{cat.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
