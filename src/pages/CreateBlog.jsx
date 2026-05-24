import { useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: "", content: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      await API.post("/blogs", form);
      toast.success("Blog published!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Failed to create blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="blog-form-page">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container-md"
      >
        <button onClick={() => navigate(-1)} className="back-btn">
          <svg className="back-btn-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <h1 className="text-white">Create New Post</h1>
        <p className="text-muted">Share your thoughts with the world</p>

        <form onSubmit={handleSubmit}>
          <div className="card-form form-card-stack">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                placeholder="Enter an engaging title..."
                value={form.title}
                className="form-input"
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea
                rows="12"
                placeholder="Write your blog content..."
                value={form.content}
                className="form-textarea"
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
              <p className="form-char-count">{form.content.length} characters</p>
            </div>
            <div className="form-actions">
              <button type="button" onClick={() => navigate(-1)} className="btn btn-ghost">
                Cancel
              </button>
              <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? (
                  <>
                    <div className="spinner spinner-sm" />
                    Publishing...
                  </>
                ) : (
                  "Publish Post"
                )}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateBlog;
