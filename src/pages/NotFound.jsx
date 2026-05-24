import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="not-found-content"
      >
        <h1 className="text-gradient">404</h1>
        <p>The page you're looking for doesn't exist.</p>
        <button onClick={() => navigate("/")} className="btn btn-primary">
          Go Home
        </button>
      </motion.div>
    </div>
  );
}
