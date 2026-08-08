import { motion } from "framer-motion";

const hearts = [
  { symbol: "♡", left: "7%", delay: 0, duration: 9, size: 18 },
  { symbol: "♥", left: "17%", delay: 2, duration: 11, size: 14 },
  { symbol: "♡", left: "29%", delay: 1, duration: 8, size: 22 },
  { symbol: "♥", left: "41%", delay: 3, duration: 10, size: 16 },
  { symbol: "♡", left: "54%", delay: 0.5, duration: 12, size: 20 },
  { symbol: "♥", left: "66%", delay: 2.5, duration: 9, size: 15 },
  { symbol: "♡", left: "78%", delay: 1.5, duration: 11, size: 19 },
  { symbol: "♥", left: "90%", delay: 4, duration: 8, size: 13 },
];

function FloatingHearts() {
  return (
    <div className="floating-hearts">
      {hearts.map((heart, index) => (
        <motion.span
          key={index}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
          }}
          initial={{
            y: "110vh",
            opacity: 0,
          }}
          animate={{
            y: "-15vh",
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {heart.symbol}
        </motion.span>
      ))}
    </div>
  );
}

export default FloatingHearts;