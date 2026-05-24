import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const { user } = useAuth();

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");

      const myBlogs = res.data.filter(
        (blog) => blog.author?._id === user?.id
      );

      setBlogs(myBlogs);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const deleteBlog = async (id) => {
    try {
      await API.delete(`/blogs/${id}`);

      toast.success("Blog deleted successfully");

      setDeleteId(null);

      fetchBlogs();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="dashboard">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="dashboard-header"
        >
          <div>
            <h1 className="navbar-username">Hello, {user?.name}</h1>
            <p>Manage your blog posts</p>
          </div>

          <Link to="/create" className="dashboard-new-btn">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New Post
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="stats-grid"
        >
          <div className="card-glass stat-card">
            <p className="text-muted-sm">Total Posts</p>
            <h2>{blogs.length}</h2>
          </div>

          <div className="card-glass stat-card">
            <p className="text-muted-sm">Status</p>
            <div className="stat-status">
              <span className="stat-dot" />
              <span className="stat-active">Active</span>
            </div>
          </div>

          <div className="card-glass stat-card">
            <p className="text-muted-sm">Latest Post</p>
            <p className="stat-latest truncate">
              {blogs.length > 0 ? blogs[0]?.title : "No posts yet"}
            </p>
          </div>
        </motion.div>

        {loading ? (
          <div className="loading-block">
            <div className="spinner spinner-lg" />
          </div>
        ) : blogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="dashboard-empty"
          >
            <div className="dashboard-empty-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>

            <h2>No posts yet</h2>
            <p>Create your first blog post to get started</p>

            <Link to="/create" className="btn btn-primary">
              Create First Post
            </Link>
          </motion.div>
        ) : (
          <div className="dashboard-list">
            <AnimatePresence>
              {blogs.map((blog, i) => (
                <motion.div
                  key={blog._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="dashboard-item"
                >
                  <div className="dashboard-item-inner">
                    <div className="dashboard-item-content">
                      <h2>{blog.title}</h2>
                      <p className="line-clamp-2">{blog.content}</p>
                      {blog.createdAt && (
                        <p className="dashboard-item-date">
                          {new Date(blog.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      )}
                    </div>

                    <div className="dashboard-item-actions">
                      <Link to={`/blog/${blog._id}`} className="btn-view">
                        View
                      </Link>
                      <Link to={`/edit/${blog._id}`} className="btn-edit">
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteId(blog._id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setDeleteId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01" />
                </svg>
              </div>

              <h3>Delete Post?</h3>
              <p>This action cannot be undone.</p>

              <div className="modal-actions">
                <button onClick={() => setDeleteId(null)} className="modal-cancel">
                  Cancel
                </button>
                <button onClick={() => deleteBlog(deleteId)} className="btn-danger-solid">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
