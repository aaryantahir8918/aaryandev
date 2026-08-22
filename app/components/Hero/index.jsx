"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { personal } from "@/utils/data";
import { HeadingReveal, CaptionReveal, BodyReveal } from "../TextReveal";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" data-reveal="section">
      <motion.div 
        className={styles.bgImage}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.6 }}
      >
        <Image 
          src="/aaryandev.jpg" 
          alt="Aaryan Tahir" 
          fill 
          priority
          style={{ objectFit: 'contain', objectPosition: 'right center' }} 
        />
      </motion.div>

      <div className={styles.inner}>
        <div className={styles.textContent}>
          <CaptionReveal className={styles.kicker}>Based at {personal.university}</CaptionReveal>
          <HeadingReveal
            as="h1"
            text={`I am ${personal.brand}, ${personal.title}.`}
            className={styles.title}
          />
          <BodyReveal className={styles.copy}>
            I build and deploy production machine learning systems, real-time edge inference pipelines, and scalable on-premise LLM platforms — bridging deep hardware engineering with applied AI.
          </BodyReveal>
        </div>
      </div>

      <motion.a
        href="#about"
        className={styles.scroll}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Scroll to Explore</span>
      </motion.a>
    </section>
  );
}
