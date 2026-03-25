export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold text-amber-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-700 mb-12">Have questions about our library? We'd love to hear from you!</p>
        
        <form className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-700" 
              placeholder="Your name"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-700" 
              placeholder="your@email.com"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Subject</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-700" 
              placeholder="How can we help?"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Message</label>
            <textarea 
              rows="6"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-700" 
              placeholder="Your message here..."
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold text-amber-900 mb-2">📧 Email</h3>
            <p className="text-gray-700">info@library.com</p>
          </div>
          <div className="text-center bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold text-amber-900 mb-2">📞 Phone</h3>
            <p className="text-gray-700">+1 (555) 123-4567</p>
          </div>
          <div className="text-center bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-bold text-amber-900 mb-2">📍 Location</h3>
            <p className="text-gray-700">123 Library St, City, Country</p>
          </div>
        </div>
      </div>
    </div>
  );
}
