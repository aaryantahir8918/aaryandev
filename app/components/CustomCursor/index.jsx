"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./CustomCursor.module.scss";

export default function CustomCursor({ label = "", active = false }) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 25, stiffness: 180 });
  const ringY = useSpring(y, { damping: 25, stiffness: 180 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 900px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("mousemove", onMove);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.span className={styles.dot} style={{ x, y }} />
      <motion.span
        className={`${styles.ring} ${active ? styles.active : ""}`}
        style={{ x: ringX, y: ringY }}
      >
        {label}
      </motion.span>
    </>
  );
}
