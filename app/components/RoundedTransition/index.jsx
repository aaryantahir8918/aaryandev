"use client";

import { motion } from "framer-motion";
import styles from "./RoundedTransition.module.scss";

export default function RoundedTransition() {
  return (
    <motion.div
      className={styles.transition}
      initial={{ y: "100%" }}
      animate={{ y: "100%" }}
      exit={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className={styles.curveTop} />
      <span className={styles.curveBottom} />
    </motion.div>
  );
}
