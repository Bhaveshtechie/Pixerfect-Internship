import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

function CreatePost({ setPosts }) {
  const navigate = useNavigate();

  const handleCreate = (data) => {
    const newPost = { id: Date.now(), ...data };
    setPosts((prev) => [...prev, newPost]);
    navigate("/");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Create New Post</h1>
      <PostForm onSubmit={handleCreate} />
    </div>
  );
}

export default CreatePost;
