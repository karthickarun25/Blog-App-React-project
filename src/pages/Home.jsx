import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/posts")
      .then(res => setPosts(res.data));
  }, []);

  return (
    <div className="container">
      <h2>All Blog Posts</h2>
      {posts.length === 0 && <p>No posts available.</p>}
      {posts.map(post => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Home;
