import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blogs";
import "../styles/style.css";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <div className="page-container">
        <h2>Blog Not Found</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="blog-details">
        <h2>{blog.title}</h2>

        <Link to={`/author/${blog.authorId}`} className="author-link">
          By {blog.authorName}
        </Link>

        <p>{blog.content}</p>
      </div>
    </div>
  );
};

export default BlogDetails;
