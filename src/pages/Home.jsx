import { Link, useSearchParams } from "react-router-dom";
import { blogs } from "../data/blogs";
import "../styles/style.css";

const Home = () => {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");

  const sortedBlogs = [...blogs].sort((a, b) => {
    if (sort === "asc") return a.title.localeCompare(b.title);
    if (sort === "desc") return b.title.localeCompare(a.title);
    return 0;
  });

  return (
    <div className="page-container">
      <h1 className="page-title">Blog Posts</h1>

      <div className="sort-bar">
        <Link to="/?sort=asc">Sort A–Z</Link>
        <Link to="/?sort=desc">Sort Z–A</Link>
      </div>

      <div className="blog-grid">
        {sortedBlogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <h3>{blog.title}</h3>
            <p className="blog-author">By {blog.authorName}</p>
            <Link to={`/blog/${blog.id}`} className="blog-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
