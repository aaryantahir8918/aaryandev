"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { projects } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import styles from "./Projects.module.scss";

const scaleAnimation = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  open: { scale: 1, x: "-50%", y: "-50%", transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
  closed: { scale: 0, x: "-50%", y: "-50%", transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] } }
};

const clampToViewport = (position, size, viewportSize) => {
  const edge = size / 2 + 12;
  return viewportSize <= size + 24
    ? viewportSize / 2
    : Math.min(Math.max(position, edge), viewportSize - edge);
};

export default function Projects({ onProjectHover }) {
  const [modal, setModal] = useState({ active: false, index: 0 });
  const [portalRoot, setPortalRoot] = useState(null);
  const modalContainer = useRef(null);
  const cursorLabel = useRef(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!portalRoot) return;

    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", { duration: 0.8, ease: "power3" });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", { duration: 0.8, ease: "power3" });
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", { duration: 0.45, ease: "power3" });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", { duration: 0.45, ease: "power3" });
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    xMoveContainer(centerX);
    yMoveContainer(centerY);
    xMoveCursorLabel(centerX);
    yMoveCursorLabel(centerY);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      xMoveContainer(clampToViewport(clientX, modalContainer.current.offsetWidth, window.innerWidth));
      yMoveContainer(clampToViewport(clientY, modalContainer.current.offsetHeight, window.innerHeight));
      xMoveCursorLabel(clampToViewport(clientX, cursorLabel.current.offsetWidth, window.innerWidth));
      yMoveCursorLabel(clampToViewport(clientY, cursorLabel.current.offsetHeight, window.innerHeight));
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [portalRoot]);

  return (
    <>
      <section id="projects" className={styles.section} data-reveal="section">
        <div className={styles.inner}>
          <CaptionReveal className={styles.kicker}>Selected Projects</CaptionReveal>
          <HeadingReveal as="h2" text="Projects" className={styles.heading} />
          <ul className={styles.list}>
            {projects.map((project, index) => (
              <li
                key={project.title}
                data-reveal="line"
                className={styles.row}
                onMouseEnter={() => {
                  setModal({ active: true, index });
                  if (onProjectHover) onProjectHover(true);
                }}
                onMouseLeave={() => {
                  setModal({ active: false, index });
                  if (onProjectHover) onProjectHover(false);
                }}
              >
                <h3 className={styles.rowTitle}>{project.title}</h3>
                <p className={styles.rowRole}>{project.role}</p>
                <span className={styles.rowDesc}>{project.description}</span>
              </li>
            ))}
          </ul>
        </div>

        {portalRoot &&
          createPortal(
            <>
              <motion.div
                ref={modalContainer}
                variants={scaleAnimation}
                initial="initial"
                animate={modal.active ? "open" : "closed"}
                className={styles.modalContainer}
              >
                <div style={{ top: `${modal.index * -100}%` }} className={styles.modalSlider}>
                  {projects.map((project, i) => (
                    <div key={i} className={styles.modal} style={{ backgroundColor: project.color }}>
                      {/* Add next/image here if actual images are provided */}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                ref={cursorLabel}
                variants={scaleAnimation}
                initial="initial"
                animate={modal.active ? "open" : "closed"}
                className={styles.cursorLabel}
              >
                View
              </motion.div>
            </>,
            portalRoot
          )}
      </section>
    </>
  );
}
