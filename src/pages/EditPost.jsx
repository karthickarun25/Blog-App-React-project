import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:3001/posts/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
      });
  }, [id]);

  const updatePost = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3001/posts/${id}`, { title, content })
      .then(() => navigate(`/post/${id}`));
  };

  return (
    <form onSubmit={updatePost}>
      <h2>Edit Post</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <textarea value={content} onChange={e => setContent(e.target.value)} />
      <button type="submit">Update</button>
    </form>
  );
}

export default EditPost;
