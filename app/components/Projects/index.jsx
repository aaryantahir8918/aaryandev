"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import styles from "./Projects.module.scss";

export default function Projects({ onProjectHover }) {
  const [preview, setPreview] = useState({ show: false, x: 0, y: 0, title: "" });

  const updatePosition = (event, title) => {
    setPreview({ show: true, x: event.clientX + 28, y: event.clientY + 18, title });
  };

  return (
    <section id="projects" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Selected Projects</CaptionReveal>
        <HeadingReveal as="h2" text="Work" className={styles.heading} />
        <ul className={styles.list}>
          {projects.map((project) => (
            <li
              key={project.title}
              data-reveal="line"
              className={styles.row}
              onMouseMove={(event) => updatePosition(event, project.title)}
              onMouseEnter={() => onProjectHover?.(true)}
              onMouseLeave={() => {
                setPreview((prev) => ({ ...prev, show: false }));
                onProjectHover?.(false);
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.role}</p>
              <span>{project.description}</span>
            </li>
          ))}
        </ul>
      </div>

      {preview.show && (
        <motion.div
          className={styles.preview}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1, x: preview.x, y: preview.y }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <small>View</small>
          <strong>{preview.title}</strong>
        </motion.div>
      )}
    </section>
  );
}
