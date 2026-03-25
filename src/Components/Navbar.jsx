import { Link } from "react-router-dom";
import { useBlog } from "../Context/BlogContext";

export default function Navbar() {
  const { admin, logout } = useBlog();

  return (
    <nav className="bg-amber-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">📚 Library Management</h1>
        <ul className="flex gap-6 items-center">
          <li><Link to="/" className="hover:text-amber-200 transition">Home</Link></li>
          <li><Link to="/Blogs" className="hover:text-amber-200 transition">Books</Link></li>
          <li><Link to="/About" className="hover:text-amber-200 transition">About</Link></li>
          <li><Link to="/Contact" className="hover:text-amber-200 transition">Contact</Link></li>
          
          {admin ? (
            <>
              <li className="border-l border-amber-400 pl-6">
                <Link to="/Admin/Panel" className="bg-amber-700 hover:bg-amber-600 px-4 py-2 rounded-lg transition font-bold flex items-center gap-2">
                  ⚙️ Admin Panel
                </Link>
              </li>
              <li>
                <button 
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition font-bold"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li className="border-l border-amber-400 pl-6">
              <Link to="/Admin/login" className="bg-amber-700 hover:bg-amber-600 px-4 py-2 rounded-lg transition font-bold">
                🔐 Admin
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
