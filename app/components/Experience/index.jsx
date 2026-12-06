"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { education, experiences, personal } from "@/utils/data";
import Image from "next/image";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import styles from "./Experience.module.scss";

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

export default function Experience({ onExperienceHover }) {
  const [modal, setModal] = useState({ active: false, index: 0 });
  const [portalRoot, setPortalRoot] = useState(null);
  const modalContainer = useRef(null);
  const cursorLabel = useRef(null);
  const updateCursor = (active) => {
    const desktopHover = window.matchMedia("(min-width: 1201px) and (pointer: fine)").matches;
    onExperienceHover?.(desktopHover && active);
  };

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

    const handleMouseMove = (event) => {
      xMoveContainer(clampToViewport(event.clientX, modalContainer.current.offsetWidth, window.innerWidth));
      yMoveContainer(clampToViewport(event.clientY, modalContainer.current.offsetHeight, window.innerHeight));
      xMoveCursorLabel(clampToViewport(event.clientX, cursorLabel.current.offsetWidth, window.innerWidth));
      yMoveCursorLabel(clampToViewport(event.clientY, cursorLabel.current.offsetHeight, window.innerHeight));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [portalRoot]);

  return (
    <section id="experience" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Experience</CaptionReveal>
        <HeadingReveal as="h2" text="Career" className={styles.heading} />
        <div className={styles.timeline}>
          {experiences.map((item, index) => (
            <article
              key={item.position}
              className={styles.item}
              data-reveal="line"
              onMouseEnter={() => {
                setModal({ active: true, index });
                updateCursor(true);
              }}
              onMouseLeave={() => {
                setModal({ active: false, index });
                updateCursor(false);
              }}
              onFocus={() => {
                setModal({ active: true, index });
                updateCursor(true);
              }}
              onBlur={() => {
                setModal({ active: false, index });
                updateCursor(false);
              }}
            >
              <a
                href={`${personal.links.resume}#page=1`}
                className={styles.itemLink}
                aria-label={`View ${item.company}, ${item.position}, in the resume`}
              >
                <div className={styles.itemHeader}>
                  <Image
                    src={`/logos/${item.logo}.png`}
                    alt=""
                    aria-hidden="true"
                    width={72}
                    height={64}
                    className={styles.companyLogo}
                  />
                  <h3>{item.company}</h3>
                </div>
                <div className={styles.itemMeta}>
                  <p className={styles.role}>{item.position}</p>
                  <p className={styles.period}>{item.period}</p>
                </div>
                <p className={styles.detail}>{item.details}</p>
                <span className={styles.viewLink}>View resume ↗</span>
              </a>
            </article>
          ))}
        </div>
        <div className={styles.education} data-reveal="line">
          <span>Education</span>
          <p>{education}</p>
        </div>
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
              aria-hidden="true"
            >
              <div style={{ top: `${modal.index * -100}%` }} className={styles.modalSlider}>
                {experiences.map((item) => (
                  <div key={item.position} className={styles.modal}>
                    <div className={styles.resumePreview}>
                      <div className={styles.resumeHeading}>
                        <h3>{item.company}</h3>
                        <span>{item.period}</span>
                      </div>
                      <p className={styles.resumeRole}>{item.position}</p>
                      <ul className={styles.resumeBullets}>
                        {item.resumeBullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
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
              aria-hidden="true"
            >
              View
            </motion.div>
          </>,
          portalRoot
        )}
    </section>
  );
}
