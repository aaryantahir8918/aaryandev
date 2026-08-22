"use client";

import { motion } from "framer-motion";
import { personal } from "@/utils/data";
import { HeadingReveal, CaptionReveal, BodyReveal } from "../TextReveal";
import MagneticButton from "../MagneticButton";
import { FiArrowDown, FiArrowUpRight, FiFileText } from "react-icons/fi";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" data-reveal="section">
      <div className={styles.inner}>
        <div className={styles.statusRow}>
          <CaptionReveal className={styles.kicker}>Based at {personal.university}</CaptionReveal>
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            <span>{personal.status || "Available for Engineering Roles"}</span>
          </div>
        </div>

        <HeadingReveal
          as="h1"
          text={`I am ${personal.brand}, ${personal.title}.`}
          className={styles.title}
        />

        <BodyReveal className={styles.copy}>
          I build and deploy production machine learning systems, real-time edge inference pipelines, and scalable on-premise LLM platforms — bridging deep hardware engineering with applied AI.
        </BodyReveal>

        <div className={styles.ctaRow}>
          <MagneticButton>
            <a href="#projects" className={styles.primaryCta}>
              <span>Explore Work</span>
              <FiArrowDown />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={personal.links.resume}
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryCta}
            >
              <FiFileText />
              <span>Resume</span>
              <FiArrowUpRight />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a href="#contact" className={styles.textCta}>
              Get in Touch
            </a>
          </MagneticButton>
        </div>
      </div>

      <motion.a
        href="#about"
        className={styles.scroll}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Scroll to Explore</span>
        <FiArrowDown />
      </motion.a>
    </section>
  );
}

