"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import styles from "./Projects.module.scss";

export default function Projects({ onProjectHover }) {
  const [preview, setPreview] = useState({ show: false, x: 0, y: 0, title: "", category: "" });

  const updatePosition = (event, title, category) => {
    setPreview({ show: true, x: event.clientX + 28, y: event.clientY + 18, title, category });
  };

  return (
    <section id="projects" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Featured Engineering & Research</CaptionReveal>
        <HeadingReveal as="h2" text="Selected Work" className={styles.heading} />
        <ul className={styles.list}>
          {projects.map((project) => {
            const primaryLink = project.demo || project.github;
            return (
              <li
                key={project.title}
                data-reveal="line"
                className={styles.row}
                onMouseMove={(event) => updatePosition(event, project.title, project.category)}
                onMouseEnter={() => onProjectHover?.(true)}
                onMouseLeave={() => {
                  setPreview((prev) => ({ ...prev, show: false }));
                  onProjectHover?.(false);
                }}
              >
                <div className={styles.titleCol}>
                  <div className={styles.badgeRow}>
                    <span className={styles.categoryBadge}>{project.category || "Project"}</span>
                    {project.featured && (
                      <span className={styles.featuredBadge}>Featured</span>
                    )}
                  </div>
                  <h3 className={styles.title}>
                    {primaryLink ? (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.titleLink}
                      >
                        {project.title}
                        <FiArrowUpRight className={styles.arrowIcon} />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className={styles.roleText}>{project.role}</p>
                </div>

                <div className={styles.descCol}>
                  <p className={styles.description}>{project.description}</p>
                  {project.tools && project.tools.length > 0 && (
                    <div className={styles.tags}>
                      {project.tools.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={styles.actionsCol}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.actionBtn}
                      title="Live Demo"
                    >
                      <FiExternalLink />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`${styles.actionBtn} ${styles.codeBtn}`}
                      title="Source Code"
                    >
                      <FiGithub />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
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
          <small>{preview.category || "Explore"}</small>
          <strong>{preview.title}</strong>
        </motion.div>
      )}
    </section>
  );
}

