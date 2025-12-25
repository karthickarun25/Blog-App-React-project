import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/posts/${id}`)
      .then(res => setPost(res.data));
  }, [id]);

  const deletePost = () => {
    axios.delete(`http://localhost:3001/posts/${id}`)
      .then(() => navigate("/"));
  };

  if (!post) return null;

  return (
    <div className="post-details">
      <h2>{post.title}</h2>
      <p>{post.content}</p>

      <div className="actions">
        <button className="edit" onClick={() => navigate(`/edit/${id}`)}>
          Edit
        </button>
        <button className="delete" onClick={deletePost}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostDetails;
