"use client";

import { motion } from "framer-motion";

const wrapper = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const word = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export function HeadingReveal({ text, as: Tag = "h1", className = "" }) {
  return (
    <Tag className={className}>
      <motion.span initial="hidden" animate="visible" variants={wrapper} className="revealWords">
        {text.split(" ").map((item, i) => (
          <span className="revealWord" key={`${item}-${i}`}>
            <motion.span variants={word}>{item}&nbsp;</motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function BodyReveal({ children, className = "" }) {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.p>
  );
}

export function CaptionReveal({ children, className = "" }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.span>
  );
}
