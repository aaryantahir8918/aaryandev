"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { skills } from "@/utils/data";
import styles from "./Marquee.module.scss";

const items = [...skills, ...skills, ...skills].join(" • ");

export default function Marquee() {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], [0, -220]);

  return (
    <section className={styles.section} aria-label="Skills marquee" data-reveal="section">
      <motion.p style={{ x }}>{items}</motion.p>
    </section>
  );
}
