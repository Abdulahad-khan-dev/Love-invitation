import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FloatingHearts from "../components/FloatingHearts";
import PageTransition from "../components/PageTransition";
import "../styles/Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <main className="welcome-page">
        <FloatingHearts />

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <motion.div
          className="welcome-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="small-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles size={15} />
            A little something for you
          </motion.div>

          <motion.div
            className="main-heart"
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <Heart size={48} fill="currentColor" />
          </motion.div>

          <motion.p
            className="intro-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Hey you...
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            I have something
            <br />
            <span>special</span> to ask you.
          </motion.h1>

          <motion.p
            className="description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            So take a little moment,
            <br />
            and open this for me...
          </motion.p>

          <motion.button
            className="start-button"
            onClick={() => navigate("/story")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Open My Heart
            <ArrowRight size={19} />
          </motion.button>

          <motion.div
            className="bottom-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.6 }}
          >
            made with a little bit of love ♡
          </motion.div>
        </motion.div>
      </main>
    </PageTransition>
  );
}

export default Welcome;