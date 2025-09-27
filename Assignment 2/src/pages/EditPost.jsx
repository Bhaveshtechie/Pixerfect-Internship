import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

function EditPost({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Post not found</p>;

  const handleUpdate = (data) => {
    const updated = posts.map((p) =>
      p.id === post.id ? { ...p, ...data } : p
    );
    setPosts(updated);
    navigate(`/post/${post.id}`);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Edit Post</h1>
      <PostForm onSubmit={handleUpdate} initialData={post} />
    </div>
  );
}

export default EditPost;
