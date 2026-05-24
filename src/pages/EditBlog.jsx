import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await API.get(`/blogs/${id}`);
        setForm({ title: res.data.title, content: res.data.content });
      } catch (err) {
        toast.error("Failed to load blog");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setSaving(true);
    try {
      await API.put(`/blogs/${id}`, form);
      toast.success("Blog updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Failed to update blog");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-md" />
      </div>
    );
  }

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

        <div className="blog-form-header">
          <div className="icon-box-amber">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div>
            <h1>Edit Post</h1>
            <p>Update your blog content</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-form form-card-stack">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                placeholder="Blog title..."
                value={form.title}
                className="form-input"
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea
                rows="14"
                placeholder="Write your content..."
                value={form.content}
                className="form-textarea form-textarea-lg"
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
              <p className="form-char-count">{form.content.length} characters</p>
            </div>
            <div className="form-actions">
              <button type="button" onClick={() => navigate("/dashboard")} className="btn btn-ghost">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-primary">
                {saving ? (
                  <>
                    <div className="spinner spinner-sm" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EditBlog;
