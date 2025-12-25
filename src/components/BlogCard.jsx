import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <div className="card">
      <h3>{post.title}</h3>
      <p>{post.content.substring(0, 120)}...</p>
      <Link to={`/post/${post.id}`}>Read More</Link>
    </div>
  );
}

export default BlogCard;
