import { useParams, useNavigate, Link } from "react-router-dom";

function PostDetail({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Post not found</p>;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== post.id));
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{post.title}</h2>
      <p>
        <em>by {post.author || "Unknown"}</em>
      </p>
      <p>{post.content}</p>

      <div>
        <button onClick={() => navigate(`/edit/${post.id}`)}>Edit</button>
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
