import React from "react";
import "./Last_Section.css";
import { motion } from "framer-motion";

export const Last_Section = () => {
  return (
    <section className="last-section">
      <h1>Unlock Your Lifestyle Upgrade Today</h1>
      <p>Join thousands already earning with EMGT Card.</p>

      <motion.a
        className="last-btn"
        href="#"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.08, 1] }} // pulse
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.15,
          boxShadow: "0 0 20px rgba(255,255,255,0.8)", // glow on hover
        }}
        whileTap={{ scale: 0.92 }}
      >
        Get Started Now
      </motion.a>
    </section>
  );
};
