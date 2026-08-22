"use client";

import { motion } from "framer-motion";
import { personal } from "@/utils/data";
import { HeadingReveal, BodyReveal } from "../TextReveal";
import Typewriter from "../Typewriter";
import ParticleImage from "./ParticleImage";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" data-reveal="section">
      <div className={styles.canvasWrapper}>
        <ParticleImage />
      </div>

      <div className={styles.inner}>
        <div className={styles.textContent}>
          <motion.p 
            className={styles.kicker}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 3.2 }}
          >
            <Typewriter 
              pauseTime={3000}
              strings={[
                "Based at Drexel University",
                "1 year of Experience at Exelon Peco",
                "Drexel Research Founder & Lead",
                "AI Co-op at Susquehanna (SIG)"
              ]} 
            />
          </motion.p>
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
