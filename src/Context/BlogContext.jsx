import React, { createContext, useContext, useState } from "react";

const BlogContext = createContext();

export function BlogProvider({ children }) {
  const [admin, setAdmin] = useState(false);

  // Site Settings - Easily updateable
  const [settings, setSettings] = useState({
    siteName: "BookVerse",
    siteTagline: "Your Gateway to Unlimited Books",
    adminEmail: "admin@blog.com",
    adminPassword: "admin123",
    currency: "RWF",
    plans: {
      free: { name: "Free", price: 0, features: ["Browse all books", "Read sample chapters", "Limited to 1 book/month"] },
      premium: { name: "Premium", price: 10390, features: ["Read unlimited books", "Download up to 20 books", "Listen to audiobooks", "Ad-free reading"] },
      pro: { name: "Pro", price: 20780, features: ["All Premium features", "Download unlimited", "Family sharing (5 users)", "Priority support"] }
    },
    categories: ["Fiction", "Science", "History", "Self-Help", "Technology", "Romance", "Mystery", "Biography"],
    contactEmail: "info@library.com",
    contactPhone: "+1 (555) 123-4567",
    contactAddress: "123 Library St, City, Country",
    supportMessage: "Welcome to BookVerse Admin Panel - All operations are secure and logged"
  });

  const [posts, setPosts] = useState([
    { id: 1, title: "The Great Gatsby", content: "A classic novel exploring themes of wealth and love in 1920s America.", author: "F. Scott Fitzgerald", price: 10390, category: "Fiction", year: 1925 },
    { id: 2, title: "To Kill a Mockingbird", content: "A gripping tale of racial injustice and childhood innocence in the American South.", author: "Harper Lee", price: 10390, category: "Fiction", year: 1960 },
    { id: 3, title: "1984", content: "A dystopian masterpiece depicting a totalitarian society under constant surveillance.", author: "George Orwell", price: 10390, category: "Science", year: 1949 }
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", plan: "Premium", access: [1, 2], joinDate: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", plan: "Free", access: [], joinDate: "2024-01-20" }
  ]);

  const [bookAccess, setBookAccess] = useState([
    { userId: 1, bookId: 1, type: "read", expiryDate: "2025-12-31" },
    { userId: 1, bookId: 2, type: "download", expiryDate: "2025-12-31" }
  ]);

  // Settings Management
  const updateSettings = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
  };

  const updatePlans = (newPlans) => {
    setSettings({ ...settings, plans: newPlans });
  };

  const updateCategories = (newCategories) => {
    setSettings({ ...settings, categories: newCategories });
  };

  const updateSiteBranding = (siteName, siteTagline) => {
    setSettings({ ...settings, siteName, siteTagline });
  };

  const updateContactInfo = (email, phone, address) => {
    setSettings({ ...settings, contactEmail: email, contactPhone: phone, contactAddress: address });
  };

  // Admin Authentication with dynamic credentials
  const login = (email, password) => {
    if (email === settings.adminEmail && password === settings.adminPassword) {
      setAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => setAdmin(false);

  // Book Management (CRUD)
  const addPost = (post) => setPosts([...posts, { ...post, id: Date.now() }]);
  const deletePost = (id) => setPosts(posts.filter(p => p.id !== id));
  const updatePost = (id, updated) => {
    setPosts(posts.map(p => p.id === id ? updated : p));
  };

  // User Management (CRUD)
  const addUser = (user) => setUsers([...users, { ...user, id: Date.now(), joinDate: new Date().toISOString().split('T')[0] }]);
  const deleteUser = (id) => setUsers(users.filter(u => u.id !== id));
  const updateUser = (id, updated) => {
    setUsers(users.map(u => u.id === id ? updated : u));
  };

  // Access Management
  const grantAccess = (userId, bookId, type, expiryDate) => {
    const existing = bookAccess.find(a => a.userId === userId && a.bookId === bookId);
    if (existing) {
      setBookAccess(bookAccess.map(a => 
        a.userId === userId && a.bookId === bookId ? { ...a, type, expiryDate } : a
      ));
    } else {
      setBookAccess([...bookAccess, { userId, bookId, type, expiryDate }]);
    }
  };

  const revokeAccess = (userId, bookId) => {
    setBookAccess(bookAccess.filter(a => !(a.userId === userId && a.bookId === bookId)));
  };

  const getUserAccess = (userId) => {
    return bookAccess.filter(a => a.userId === userId);
  };

  return (
    <BlogContext.Provider value={{
      // Settings
      settings, updateSettings, updatePlans, updateCategories, updateSiteBranding, updateContactInfo,
      // Admin
      admin, login, logout,
      // Books
      posts, addPost, deletePost, updatePost,
      // Users
      users, addUser, deleteUser, updateUser,
      // Access
      bookAccess, grantAccess, revokeAccess, getUserAccess
    }}>
      {children}
    </BlogContext.Provider>
  );
}

export const useBlog = () => useContext(BlogContext);

