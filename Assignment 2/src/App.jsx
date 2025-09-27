import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

function App() {
  //Load posts from localStorage on first render
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });

  //Save posts whenever they change
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/create">Create Post</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home posts={posts} />} />
          <Route
            path="/post/:id"
            element={<PostDetail posts={posts} setPosts={setPosts} />}
          />
          <Route path="/create" element={<CreatePost setPosts={setPosts} />} />
          <Route
            path="/edit/:id"
            element={<EditPost posts={posts} setPosts={setPosts} />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
