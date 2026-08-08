import { motion } from "framer-motion";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FloatingHearts from "../components/FloatingHearts";
import PageTransition from "../components/PageTransition";
import "../styles/Forever.css";

function Forever() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <main className="forever-page">
        <FloatingHearts />

        <div className="forever-glow forever-glow-one"></div>
        <div className="forever-glow forever-glow-two"></div>

        {/* Celebration hearts */}
        <div className="celebration-hearts">
          {["♡", "♥", "♡", "♥", "♡", "♥", "♡", "♥"].map(
            (heart, index) => (
              <motion.span
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1.2, 1, 0.7],
                  x: [
                    0,
                    (index - 4) * 45,
                    (index - 4) * 70,
                  ],
                  y: [
                    0,
                    -100 - index * 15,
                    -190 - index * 10,
                  ],
                }}
                transition={{
                  duration: 3,
                  delay: index * 0.15,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                {heart}
              </motion.span>
            )
          )}
        </div>

        <motion.section
          className="forever-content"
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            className="forever-sparkle"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Sparkles size={22} />
          </motion.div>

          <motion.div
            className="forever-heart"
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart size={62} fill="currentColor" />
          </motion.div>

          <motion.p
            className="forever-small"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            You said yes...
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 0.9,
            }}
          >
            Then it's
            <br />
            <span>forever.</span>
          </motion.h1>

          <motion.div
            className="forever-line"
            initial={{ width: 0, opacity: 0 }}
            animate={{
              width: "80px",
              opacity: 1,
            }}
            transition={{
              delay: 1.1,
              duration: 0.7,
            }}
          ></motion.div>

          <motion.p
            className="forever-message"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1.3,
              duration: 0.8,
            }}
          >
            Maybe this is just a little website...
            <br />
            but the feeling behind it is real.
          </motion.p>

          <motion.p
            className="forever-final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            Here's to every moment we haven't lived yet. ♡
          </motion.p>

          <motion.button
            className="restart-button"
            onClick={() => navigate("/")}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 2.2,
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            <RotateCcw size={15} />
            Start Again
          </motion.button>
        </motion.section>
      </main>
    </PageTransition>
  );
}

export default Forever;