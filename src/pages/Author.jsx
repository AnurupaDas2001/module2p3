import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blogs";
import "../styles/style.css";

const Author = () => {
  const { authorId } = useParams();

  const authorBlogs = blogs.filter(
    (blog) => blog.authorId === authorId
  );

  return (
    <div className="page-container">
      <h2 className="author-title">Posts by Author</h2>

      {authorBlogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <div className="blog-grid">
          {authorBlogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <h3>{blog.title}</h3>
              <Link to={`/blog/${blog.id}`} className="blog-btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Author;
