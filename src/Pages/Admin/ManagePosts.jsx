import { Link } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function ManagePosts() {
  const { posts, deletePost } = useBlog();

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Manage Posts</h2>
      {posts.map(post => (
        <div key={post.id} className="border p-4 mb-3 rounded flex justify-between">
          <h3 className="font-bold">{post.title}</h3>
          <div className="space-x-4">
            <Link to={`/Admin/edit/${post.id}`} className="text-blue-600">Edit</Link>
            <button onClick={()=>deletePost(post.id)} className="text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
