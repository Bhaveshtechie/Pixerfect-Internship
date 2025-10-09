import { Link } from "react-router-dom";

function Home({ posts }) {
  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.length === 0 ? (
        <p>
          No posts yet. <Link to="/create">Create one!</Link>
        </p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post._id || post.id} className="post-card">
              <Link to={`/post/${post._id || post.id}`}>
                <h3>{post.title}</h3>
                <p>
                  <em>by {post.author || "Unknown"}</em>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
