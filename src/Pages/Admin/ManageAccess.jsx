import { useState } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function ManageAccess() {
  const { users, posts, bookAccess, grantAccess, revokeAccess } = useBlog();
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [accessType, setAccessType] = useState("read");
  const [expiryDate, setExpiryDate] = useState("");

  const handleGrantAccess = () => {
    if (selectedUser && selectedBook && expiryDate) {
      grantAccess(parseInt(selectedUser), parseInt(selectedBook), accessType, expiryDate);
      setSelectedUser("");
      setSelectedBook("");
      setAccessType("read");
      setExpiryDate("");
      alert("Access granted successfully!");
    } else {
      alert("Please fill all fields");
    }
  };

  const userAccessList = selectedUser ? bookAccess.filter(a => a.userId === parseInt(selectedUser)) : [];

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-amber-900 mb-8">🔐 Manage Book Access</h2>

        {/* Grant Access Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-amber-900 mb-6">Grant Access to User</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <select 
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
            >
              <option value="">Select User</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>

            <select 
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
            >
              <option value="">Select Book</option>
              {posts.map(post => (
                <option key={post.id} value={post.id}>{post.title}</option>
              ))}
            </select>

            <select 
              value={accessType}
              onChange={(e) => setAccessType(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
            >
              <option value="read">Read Online</option>
              <option value="download">Download</option>
              <option value="audio">Audiobook</option>
              <option value="all">All Access</option>
            </select>

            <input 
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-amber-700"
            />

            <button 
              onClick={handleGrantAccess}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              Grant Access
            </button>
          </div>
        </div>

        {/* Access List */}
        {selectedUser && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-amber-700 text-white px-6 py-4">
              <h3 className="text-xl font-bold">Access Granted to: {users.find(u => u.id === parseInt(selectedUser))?.name}</h3>
            </div>
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left font-bold">Book</th>
                  <th className="px-6 py-3 text-left font-bold">Access Type</th>
                  <th className="px-6 py-3 text-left font-bold">Expiry Date</th>
                  <th className="px-6 py-3 text-center font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {userAccessList.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No access granted yet</td>
                  </tr>
                ) : (
                  userAccessList.map((access, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">
                        {posts.find(p => p.id === access.bookId)?.title}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
                          {access.type === 'read' ? '📖 Read Online' :
                           access.type === 'download' ? '⬇️ Download' :
                           access.type === 'audio' ? '🎧 Audiobook' : '🔓 All Access'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{access.expiryDate}</td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => revokeAccess(parseInt(selectedUser), access.bookId)}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* All Access Overview */}
        {!selectedUser && bookAccess.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-8">
            <div className="bg-amber-700 text-white px-6 py-4">
              <h3 className="text-xl font-bold">All Access Grants ({bookAccess.length})</h3>
            </div>
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left font-bold">User</th>
                  <th className="px-6 py-3 text-left font-bold">Book</th>
                  <th className="px-6 py-3 text-left font-bold">Type</th>
                  <th className="px-6 py-3 text-left font-bold">Expires</th>
                  <th className="px-6 py-3 text-center font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookAccess.map((access, idx) => (
                  <tr key={idx} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">{users.find(u => u.id === access.userId)?.name}</td>
                    <td className="px-6 py-4">{posts.find(p => p.id === access.bookId)?.title}</td>
                    <td className="px-6 py-4 text-sm">{access.type}</td>
                    <td className="px-6 py-4">{access.expiryDate}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => revokeAccess(access.userId, access.bookId)}
                        className="text-red-600 hover:text-red-800 font-semibold text-sm"
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Link to="/Admin/Dashboard" className="inline-block mt-6 bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-6 rounded-lg transition">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
