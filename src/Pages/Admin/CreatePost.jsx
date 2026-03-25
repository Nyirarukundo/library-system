import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function CreatePost() {
  const { addPost } = useBlog();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
    price: 10390,
    category: "Fiction",
    year: new Date().getFullYear()
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'year' ? parseInt(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.content && formData.author) {
      addPost(formData);
      navigate("/Admin/manage-books");
    } else {
      alert("Please fill all required fields");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-amber-900 mb-8">➕ Add New Book</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-bold text-gray-700 mb-2">Book Title *</label>
            <input 
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-2">Author *</label>
            <input 
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-gray-700 mb-2">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              >
                <option>Fiction</option>
                <option>Science</option>
                <option>History</option>
                <option>Self-Help</option>
                <option>Technology</option>
                <option>Romance</option>
                <option>Mystery</option>
                <option>Biography</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-2">Publication Year</label>
              <input 
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-2">Price (RWF)</label>
            <input 
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-2">Description / Content *</label>
            <textarea 
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter book description and content"
              rows="8"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
              required
            ></textarea>
          </div>

          <div className="flex gap-4">
            <button 
              type="submit"
              className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-8 rounded-lg transition"
            >
              📚 Publish Book
            </button>
            <Link to="/Admin/manage-books" className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

