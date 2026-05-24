import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import BlogCard from "../components/BlogCard";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="hero-content"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-badge"
          >
            <span className="hero-badge-dot" />
            Welcome to BlogVerse
          </motion.div>

          <h1 className="hero-title">
            <span className="text-white">Explore Ideas,</span>
            <br />
            <span className="text-gradient">Share Stories</span>
          </h1>

          <p className="hero-subtitle">
            Discover insightful articles, share your knowledge, and connect with a community of passionate writers.
          </p>

          {!isAuthenticated && (
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Start Writing Today
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Sign In
              </Link>
            </div>
          )}
        </motion.div>
      </section>

      <section className="posts-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="posts-header"
        >
          <div>
            <h2>Latest Posts</h2>
            <p>
              {blogs.length} {blogs.length === 1 ? "article" : "articles"} published
            </p>
          </div>
          <div className="posts-header-line" />
        </motion.div>

        {loading ? (
          <div className="loading-block">
            <div className="spinner spinner-md" />
          </div>
        ) : blogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-home"
          >
            <div className="empty-home-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3>No posts yet</h3>
            <p>Be the first to share something amazing!</p>
          </motion.div>
        ) : (
          <div className="blogs-grid">
            {blogs.map((blog, i) => (
              <BlogCard key={blog._id} blog={blog} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
