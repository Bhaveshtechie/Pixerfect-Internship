import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import api from "../api";

function CreatePost({ setPosts }) {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      const res = await api.post("/posts", data);
      const newPost = res.data;
      setPosts((prev) => [...prev, newPost]);
      navigate("/");
    } catch (err) {
      console.error("Failed to create post:", err);
      alert("Error creating post. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Create New Post</h1>
      <PostForm onSubmit={handleCreate} />
    </div>
  );
}

export default CreatePost;
