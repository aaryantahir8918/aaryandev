"use client";

import { useState } from "react";
import { personal } from "@/utils/data";
import MagneticButton from "../MagneticButton";
import { HeadingReveal } from "../TextReveal";
import { FiMail, FiCopy, FiCheck, FiGithub, FiLinkedin, FiFileText, FiArrowUp } from "react-icons/fi";
import styles from "./Contact.module.scss";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className={styles.footer} data-reveal="section">
      <div className={styles.inner}>
        <div className={styles.topSection}>
          <div className={styles.headingBlock}>
            <span className={styles.caption}>Let’s Connect</span>
            <HeadingReveal
              as="h2"
              text="Let’s build something impactful together."
              className={styles.heading}
            />
            <p className={styles.note}>
              Currently open to engineering co-ops, research opportunities, and technical collaborations.
            </p>
          </div>

          <div className={styles.emailBox}>
            <span className={styles.emailLabel}>Direct Email</span>
            <div className={styles.emailRow}>
              <a href={personal.links.email} className={styles.emailLink}>
                <FiMail />
                <span>{personal.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyBtn}
                title="Copy Email Address"
              >
                {copied ? <FiCheck className={styles.copiedIcon} /> : <FiCopy />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>
            {personal.phone && (
              <p className={styles.metaText}>
                <span>Phone:</span> {personal.phone} • {personal.location}
              </p>
            )}
          </div>
        </div>

        <div className={styles.linksBar}>
          <div className={styles.socialLinks}>
            <MagneticButton>
              <a
                href={personal.links.github}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
              >
                <FiGithub />
                <span>GitHub</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
              >
                <FiLinkedin />
                <span>LinkedIn</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={personal.links.resume}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
              >
                <FiFileText />
                <span>Resume</span>
              </a>
            </MagneticButton>
          </div>

          <button type="button" onClick={scrollToTop} className={styles.topBtn}>
            <span>Back to top</span>
            <FiArrowUp />
          </button>
        </div>

        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} {personal.name}. Built with Next.js & React.</p>
          <p>Philadelphia, Pennsylvania</p>
        </div>
      </div>
    </footer>
  );
}

