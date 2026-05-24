import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ViewBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await API.get(`/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error(err);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-md" />
      </div>
    );
  }

  if (!blog) return null;

  const isOwner = isAuthenticated && user?.id === blog.author?._id;

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="view-blog-page">
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container-article"
      >
        <button onClick={() => navigate(-1)} className="back-btn">
          <svg className="back-btn-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div>
          <div className="view-blog-meta">
            <span className="badge">Blog Post</span>
            {formattedDate && (
              <span className="text-muted-sm">{formattedDate}</span>
            )}
          </div>

          <h1 className="view-blog-title">{blog.title}</h1>

          <div className="view-blog-author-row">
            <div className="view-blog-author">
              <div className="avatar">
                {blog.author?.name?.charAt(0)?.toUpperCase() || "?"}
              </div>
              <div>
                <p className="view-blog-author-name">
                  {blog.author?.name || "Anonymous"}
                </p>
                <p className="text-muted-sm">
                  {blog.author?.email || ""}
                </p>
              </div>
            </div>

            {isOwner && (
              <Link to={`/edit/${blog._id}`} className="btn-edit">
                <svg className="btn-icon-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </Link>
            )}
          </div>
        </div>

        <div className="divider-gradient" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="view-blog-content">
            {blog.content}
          </div>
        </motion.div>

        <div className="divider-gradient" />

        <div className="view-blog-footer">
          <button onClick={() => navigate(-1)}>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Go Back
          </button>
          <Link to="/">
            All Posts
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </motion.article>
    </div>
  );
};

export default ViewBlog;
