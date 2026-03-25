import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import BlogDetail from "./Pages/BlogDetail";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminPanel from "./Pages/Admin/AdminPanel";
import AdminSettings from "./Pages/Admin/AdminSettings";
import Dashboard from "./Pages/Admin/Dashboard";
import CreatePost from "./Pages/Admin/CreatePost";
import EditPost from "./Pages/Admin/EditPost";
import ManageBooks from "./Pages/Admin/ManageBooks";
import ManageUsers from "./Pages/Admin/ManageUsers";
import ManageAccess from "./Pages/Admin/ManageAccess";

import AdminRoute from "./Components/AdminRoute";
import { BlogProvider } from "./Context/BlogContext";

export default function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* USER ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/Blogs" element={<Blog />} />
          <Route path="/Blogs/:id" element={<BlogDetail />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />

          {/* ADMIN ROUTES */}
          <Route path="/Admin/login" element={<AdminLogin />} />

          <Route path="/Admin/Panel" element={
            <AdminRoute><AdminPanel /></AdminRoute>
          } />

          <Route path="/Admin/settings" element={
            <AdminRoute><AdminSettings /></AdminRoute>
          } />

          <Route path="/Admin/Dashboard" element={
            <AdminRoute><Dashboard /></AdminRoute>
          } />

          <Route path="/Admin/create" element={
            <AdminRoute><CreatePost /></AdminRoute>
          } />

          <Route path="/Admin/manage-books" element={
            <AdminRoute><ManageBooks /></AdminRoute>
          } />

          <Route path="/Admin/manage-users" element={
            <AdminRoute><ManageUsers /></AdminRoute>
          } />

          <Route path="/Admin/manage-access" element={
            <AdminRoute><ManageAccess /></AdminRoute>
          } />

          <Route path="/Admin/edit/:id" element={
            <AdminRoute><EditPost /></AdminRoute>
          } />
        </Routes>

      </BrowserRouter>
    </BlogProvider>
  );
}
