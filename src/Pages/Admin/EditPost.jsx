import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBlog } from "../../Context/BlogContext";

export default function EditPost() {
  const { id } = useParams();
  const { posts, updatePost } = useBlog();
  const navigate = useNavigate();

  const post = posts.find(p => p.id == id);

  const [title,setTitle]=useState(post?.title || "");
  const [content,setContent]=useState(post?.content || "");

  const handleUpdate = () => {
    updatePost(post.id,{ id: post.id, title, content });
    navigate("/Admin/manage");
  };

  return (
    <div className="p-10 max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Edit Post</h2>
      <input className="w-full border p-2 mb-3" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className="w-full border p-2 mb-3" rows="6" value={content} onChange={e=>setContent(e.target.value)} />
      <button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
    </div>
  );
}
