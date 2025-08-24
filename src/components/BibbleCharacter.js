import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion";
import "./BibbleCharacter.css";

const BibbleCharacter = ({ mood, energy, onInteraction }) => {
  const [isFlying, setIsFlying] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);
  const controls = useAnimation();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(y, [-100, 100], [15, -15]);
  const scale = useMotionValue(1);
  const characterRef = useRef(null);

  // Flying animation
  useEffect(() => {
    if (isFlying) {
      const flyInterval = setInterval(() => {
        const newX = Math.random() * (window.innerWidth - 200);
        const newY = Math.random() * (window.innerHeight - 200);

        controls.start({
          x: newX,
          y: newY,
          transition: {
            duration: 3,
            ease: "easeInOut",
          },
        });
      }, 3000);

      return () => clearInterval(flyInterval);
    }
  }, [isFlying, controls]);

  // Auto-fly when energy is high
  useEffect(() => {
    if (energy > 70 && !isFlying) {
      setIsFlying(true);
    } else if (energy < 30 && isFlying) {
      setIsFlying(false);
    }
  }, [energy, isFlying]);

  // Mood-based animations
  useEffect(() => {
    if (mood === "giggly") {
      controls.start({
        scale: [1, 1.1, 1],
        rotate: [0, 5, -5, 0],
        transition: { duration: 0.5, repeat: 3 },
      });
    } else if (mood === "loved") {
      controls.start({
        scale: [1, 1.15, 1],
        transition: { duration: 0.8 },
      });
    } else if (mood === "excited") {
      controls.start({
        y: [0, -20, 0],
        scale: [1, 1.2, 1],
        transition: { duration: 0.6, repeat: 2 },
      });
    }
  }, [mood, controls]);

  const handleCharacterClick = () => {
    if (!isInteracting) {
      setIsInteracting(true);
      onInteraction("pet");

      // Add sparkle effect
      controls.start({
        scale: [1, 1.2, 1],
        transition: { duration: 0.5 },
      });

      setTimeout(() => setIsInteracting(false), 1000);
    }
  };

  const getMoodExpression = () => {
    switch (mood) {
      case "giggly":
        return "😄";
      case "loved":
        return "🥰";
      case "excited":
        return "🤩";
      case "happy":
        return "😊";
      default:
        return "😊";
    }
  };

  const getCharacterColor = () => {
    switch (mood) {
      case "giggly":
        return "#FFB6C1"; // Light pink
      case "loved":
        return "#FF69B4"; // Hot pink
      case "excited":
        return "#FFD700"; // Gold
      case "happy":
        return "#98FB98"; // Pale green
      default:
        return "#98FB98";
    }
  };

  return (
    <div className="bibble-container">
      {/* Sparkles effect */}
      {isInteracting && (
        <div className="sparkles">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="sparkle"
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                opacity: [1, 1, 0],
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
              }}
              transition={{ duration: 1, delay: i * 0.1 }}
            >
              ✨
            </motion.div>
          ))}
        </div>
      )}

      {/* Bibble Character */}
      <motion.div
        ref={characterRef}
        className="bibble-character"
        animate={controls}
        style={{
          x,
          y,
          rotate,
          scale,
          backgroundColor: getCharacterColor(),
        }}
        onClick={handleCharacterClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.1}
      >
        <div className="bibble-face">
          <div className="bibble-eyes">
            <div className="eye left-eye"></div>
            <div className="eye right-eye"></div>
          </div>
          <div className="bibble-mouth">
            {mood === "giggly" ? "😋" : mood === "excited" ? "😃" : "😊"}
          </div>
          <div className="bibble-cheeks">
            <div className="cheek left-cheek"></div>
            <div className="cheek right-cheek"></div>
          </div>
        </div>

        {/* Wings */}
        <div className="wings">
          <motion.div
            className="wing left-wing"
            animate={{
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="wing right-wing"
            animate={{
              rotate: [0, -15, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </div>

        {/* Tail */}
        <motion.div
          className="tail"
          animate={{
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Mood indicator */}
        <div className="mood-indicator">{getMoodExpression()}</div>
      </motion.div>

      {/* Flying trail effect */}
      {isFlying && (
        <motion.div
          className="flying-trail"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✨
        </motion.div>
      )}
    </div>
  );
};

export default BibbleCharacter;
