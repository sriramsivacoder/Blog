import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const BlogCard = ({ blog, index = 0 }) => {
  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="blog-card-wrap"
    >
      <div className="blog-card-glow" />

      <div className="blog-card">
        <div className="blog-card-header">
          <span className="badge">Blog</span>
          {formattedDate && (
            <span className="text-muted-sm">{formattedDate}</span>
          )}
        </div>

        <h2 className="blog-card-title line-clamp-2">
          {blog.title}
        </h2>

        <p className="blog-card-excerpt line-clamp-3">
          {blog.content}
        </p>

        <div className="blog-card-footer">
          <div className="blog-card-author">
            <div className="avatar avatar-sm">
              {blog.author?.name?.charAt(0)?.toUpperCase() || "?"}
            </div>
            <span>
              {blog.author?.name || "Anonymous"}
            </span>
          </div>

          <Link to={`/blog/${blog._id}`} className="blog-card-view">
            View
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
