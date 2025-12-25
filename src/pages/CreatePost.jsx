import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const submitPost = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3001/posts", { title, content })
      .then(() => navigate("/"));
  };

  return (
    <form onSubmit={submitPost}>
      <h2>Create Blog Post</h2>
      <input
        placeholder="Post Title"
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Post Content"
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit">Publish</button>
    </form>
  );
}

export default CreatePost;
