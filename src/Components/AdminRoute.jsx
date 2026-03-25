import { Navigate } from "react-router-dom";
import { useBlog } from "../Context/BlogContext";

export default function AdminRoute({ children }) {
  const { admin } = useBlog();
  return admin ? children : <Navigate to="/Admin/login" />;
}
