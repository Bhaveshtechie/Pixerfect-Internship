import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import api from "./api";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all posts from backend
  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await api.get("/posts");
        setPosts(res.data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/create">Create Post</Link>
      </nav>

      <div className="container">
        {loading ? (
          <p>Loading posts...</p>
        ) : (
          <Routes>
            <Route path="/" element={<Home posts={posts} />} />
            <Route
              path="/post/:id"
              element={<PostDetail posts={posts} setPosts={setPosts} />}
            />
            <Route
              path="/create"
              element={<CreatePost setPosts={setPosts} />}
            />
            <Route
              path="/edit/:id"
              element={<EditPost posts={posts} setPosts={setPosts} />}
            />
          </Routes>
        )}
      </div>
    </div>
  );
}

export default App;
