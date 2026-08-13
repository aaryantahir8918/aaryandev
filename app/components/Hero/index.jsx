"use client";

import { motion } from "framer-motion";
import { personal } from "@/utils/data";
import { HeadingReveal, CaptionReveal, BodyReveal } from "../TextReveal";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Based at {personal.university}</CaptionReveal>
        <HeadingReveal
          as="h1"
          text={`I am ${personal.brand}, ${personal.title}.`}
          className={styles.title}
        />
        <BodyReveal className={styles.copy}>
          I build products and systems that make complex technology feel seamless.
        </BodyReveal>
      </div>
      <motion.a
        href="#about"
        className={styles.scroll}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
      </motion.a>
    </section>
  );
}
