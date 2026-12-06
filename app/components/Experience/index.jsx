"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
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

export default function Experience() {
  const [modal, setModal] = useState({ active: false, index: 0 });
  const modalContainer = useRef(null);
  const cursorLabel = useRef(null);

  useEffect(() => {
    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", { duration: 0.8, ease: "power3" });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", { duration: 0.8, ease: "power3" });
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", { duration: 0.45, ease: "power3" });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", { duration: 0.45, ease: "power3" });

    const handleMouseMove = (event) => {
      xMoveContainer(event.clientX);
      const previewHeight = modalContainer.current.offsetHeight;
      const previewOffset = previewHeight / 2 + 40;
      const previewY =
        event.clientY + previewOffset + previewHeight / 2 > window.innerHeight - 12
          ? event.clientY - previewOffset
          : event.clientY + previewOffset;
      yMoveContainer(previewY);
      xMoveCursorLabel(event.clientX);
      yMoveCursorLabel(event.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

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
              onMouseEnter={() => setModal({ active: true, index })}
              onMouseLeave={() => setModal({ active: false, index })}
              onFocus={() => setModal({ active: true, index })}
              onBlur={() => setModal({ active: false, index })}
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
                  <div>
                    <h3>{item.company}</h3>
                    <p className={styles.role}>{item.position}</p>
                    <p className={styles.period}>{item.period}</p>
                  </div>
                </div>
                <p className={styles.detail}>
                  {Array.isArray(item.details) ? item.details.join(" ") : item.details}
                </p>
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

      <motion.div
        ref={modalContainer}
        variants={scaleAnimation}
        initial="initial"
        animate={modal.active ? "open" : "closed"}
        className={styles.modalContainer}
        aria-hidden="true"
      >
        <div className={styles.previewFrame}>
          <Image
            src={`/resume-sections/${experiences[modal.index].preview}.png`}
            alt=""
            fill
            sizes="(max-width: 900px) 0px, 70vw"
            className={styles.previewImage}
          />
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
    </section>
  );
}
