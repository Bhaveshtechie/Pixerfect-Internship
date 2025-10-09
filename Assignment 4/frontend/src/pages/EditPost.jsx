import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import api from "../api";

function EditPost({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p._id === id || p.id === id);

  if (!post) return <p>Post not found</p>;

  const handleUpdate = async (data) => {
    try {
      const res = await api.put(`/posts/${id}`, data);
      const updatedPost = res.data;
      setPosts((prev) =>
        prev.map((p) => (p._id === id || p.id === id ? updatedPost : p))
      );
      navigate(`/post/${id}`);
    } catch (err) {
      console.error("Failed to update post:", err);
      alert("Error updating post.");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Edit Post</h1>
      <PostForm onSubmit={handleUpdate} initialData={post} />
    </div>
  );
}

export default EditPost;
