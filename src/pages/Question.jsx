import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FloatingHearts from "../components/FloatingHearts";
import PageTransition from "../components/PageTransition";
import "../styles/Question.css";

function Question() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <main className="question-page">
        <FloatingHearts />

        <div className="question-glow question-glow-one"></div>
        <div className="question-glow question-glow-two"></div>

        <motion.div
          className="question-content"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <motion.div
            className="question-label"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={14} />
            One little question
          </motion.div>

          <motion.div
            className="question-heart"
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
          >
            <Heart size={42} fill="currentColor" />
          </motion.div>

          <motion.p
            className="question-small"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            So...
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Will you
            <br />
            <span>be mine?</span>
          </motion.h1>

          <motion.p
            className="question-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            I don't need a perfect answer.
            <br />
            Just an honest one. ❤️
          </motion.p>
<motion.div
  className="question-buttons"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.2 }}
>
  <motion.button
    className="yes-button"
    onClick={() => navigate("/forever")}
    whileHover={{ scale: 1.07 }}
    whileTap={{ scale: 0.95 }}
  >
    Yes, I will
    <Heart size={18} fill="currentColor" />
  </motion.button>

  <motion.button
    className="no-button"
    onMouseEnter={(e) => {
      const button = e.currentTarget;

      const maxX = window.innerWidth - button.offsetWidth - 30;
      const maxY = window.innerHeight - button.offsetHeight - 30;

      const x = Math.max(30, Math.random() * maxX);
      const y = Math.max(30, Math.random() * maxY);

      button.style.position = "fixed";
      button.style.left = `${x}px`;
      button.style.top = `${y}px`;
    }}
    onTouchStart={(e) => {
      const button = e.currentTarget;

      const maxX = window.innerWidth - button.offsetWidth - 30;
      const maxY = window.innerHeight - button.offsetHeight - 30;

      const x = Math.max(30, Math.random() * maxX);
      const y = Math.max(30, Math.random() * maxY);

      button.style.position = "fixed";
      button.style.left = `${x}px`;
      button.style.top = `${y}px`;
    }}
  >
    No 😭
  </motion.button>
</motion.div>

          <motion.p
            className="question-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.7 }}
          >
            whatever you choose, this little moment will always be special ♡
          </motion.p>
        </motion.div>
      </main>
    </PageTransition>
  );
}

export default Question;