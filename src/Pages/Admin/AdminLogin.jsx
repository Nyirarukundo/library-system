import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function AdminLogin() {
  const { login } = useBlog();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate("/Admin/Panel");
    } else {
      setError("Invalid email or password. Try admin@blog.com / admin123");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-900 to-amber-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">🔐</h1>
          <h2 className="text-4xl font-bold text-white">Admin Login</h2>
          <p className="text-amber-200 mt-2">BookVerse Library Control Panel</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">Email Address</label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@blog.com"
                className="w-full border-2 border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700 transition"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full border-2 border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700 transition"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border-l-4 border-red-600 text-red-700 p-4 rounded">
                <p className="font-bold text-sm">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button 
              type="submit"
              className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 rounded-lg transition text-lg"
            >
              🔓 Login to Admin Panel
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-amber-50 rounded-lg">
            <p className="text-gray-700 font-bold text-sm mb-2">Demo Credentials:</p>
            <p className="text-gray-600 text-sm"><strong>Email:</strong> admin@blog.com</p>
            <p className="text-gray-600 text-sm"><strong>Password:</strong> admin123</p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-white hover:text-amber-200 font-bold transition">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
