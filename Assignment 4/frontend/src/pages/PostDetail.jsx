import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

function PostDetail({ setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch single post
  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await api.get(`/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        console.error("Failed to fetch post:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`/posts/${id}`);
        setPosts((prev) => prev.filter((p) => p._id !== id && p.id !== id));
        navigate("/");
      } catch (err) {
        console.error("Failed to delete post:", err);
        alert("Error deleting post.");
      }
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>
        <em>by {post.author || "Unknown"}</em>
      </p>
      <p>{post.content}</p>

      <div>
        <button onClick={() => navigate(`/edit/${post._id || post.id}`)}>
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="delete"
          style={{ marginLeft: "0.5rem" }}
        >
          Delete
        </button>
      </div>
      <p style={{ marginTop: "1rem" }}>
        <Link to="/">← Back</Link>
      </p>
    </div>
  );
}

export default PostDetail;
