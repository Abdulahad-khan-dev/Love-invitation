import { motion } from "framer-motion";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FloatingHearts from "../components/FloatingHearts";
import PageTransition from "../components/PageTransition";
import "../styles/Story.css";

const moments = [
  {
    number: "01",
    title: "The Beginning",
    text: "It all started with something so simple... a conversation, a smile, and a feeling neither of us expected.",
    icon: "♡",
  },
  {
    number: "02",
    title: "Getting Closer",
    text: "Little conversations slowly became long conversations. Somehow, talking to you became my favorite part of the day.",
    icon: "♥",
  },
  {
    number: "03",
    title: "That Feeling",
    text: "Somewhere between all those little moments, you became someone I didn't want to imagine my days without.",
    icon: "♡",
  },
];

function Story() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <main className="story-page">
        <FloatingHearts />

        {/* Background glow */}
        <div className="story-glow story-glow-one"></div>
        <div className="story-glow story-glow-two"></div>

        <section className="story-hero">
          <motion.div
            className="story-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Sparkles size={14} />
            A little story
          </motion.div>

          <motion.div
            className="story-heart"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            <Heart size={28} fill="currentColor" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.35,
            }}
          >
            Before I ask you...
            <br />
            <span>let me tell you why.</span>
          </motion.h1>

          <motion.p
            className="story-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
          >
            Because sometimes the smallest moments
            <br />
            become the most beautiful memories.
          </motion.p>

          <motion.div
            className="scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1.2 }}
          >
            <span>scroll slowly</span>
            <ArrowDown size={16} />
          </motion.div>
        </section>

        <section className="moments-section">
          <div className="story-line"></div>

          {moments.map((moment, index) => (
            <motion.article
              className={`moment-card ${
                index % 2 === 0 ? "left-card" : "right-card"
              }`}
              key={moment.number}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.8,
                delay: 0.1,
              }}
            >
              <div className="moment-number">
                {moment.number}
              </div>

              <div className="moment-content">
                <div className="moment-icon">
                  {moment.icon}
                </div>

                <h2>{moment.title}</h2>

                <p>{moment.text}</p>
              </div>
            </motion.article>
          ))}
        </section>

        <motion.section
          className="story-ending"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
          }}
        >
          <div className="ending-heart">
            <Heart size={25} fill="currentColor" />
          </div>

          <p>And somehow...</p>

          <h2>
            every little moment
            <br />
            led me <span>here.</span>
          </h2>

          <button
            className="story-next-button"
            onClick={() => navigate("/question")}
          >
            There's one more thing
            <Heart size={16} fill="currentColor" />
          </button>
        </motion.section>
      </main>
    </PageTransition>
  );
}

export default Story;