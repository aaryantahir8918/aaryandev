"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { personal } from "@/utils/data";
import RoundedButton from "../RoundedButton";
import MagneticButton from "../MagneticButton";
import styles from "./Contact.module.scss";

export default function Contact() {
  const [time, setTime] = useState("");
  const container = useRef(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "America/New_York" }) + " EST");
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact" className={styles.footer} ref={container}>
      <div className={styles.curveContainer}>
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,100 C480,0 960,0 1440,100 L1440,100 L0,100 Z" fill="#1C1D20" />
        </svg>
      </div>

      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.titleGroup}>
            <div className={styles.avatarWrap}>
              <Image src="/aaryandev.jpg" alt="Aaryan Tahir" width={100} height={100} className={styles.avatar} />
              <h2 className={styles.title}>Let&apos;s work</h2>
            </div>
            <h2 className={styles.title}>together</h2>
          </div>
          
          <div className={styles.ctaWrap}>
            <RoundedButton href={personal.links.resume} target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
              Get Resume
            </RoundedButton>
          </div>
        </div>

        <div className={styles.contactPills}>
          <MagneticButton>
            <a href={personal.links.email} className={styles.pillBtn}>{personal.email}</a>
          </MagneticButton>
          <MagneticButton>
            <a href={`tel:${personal.phone.replace(/\s/g, '')}`} className={styles.pillBtn}>{personal.phone}</a>
          </MagneticButton>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.metaGrid}>
          <div className={styles.col}>
            <span className={styles.label}>VERSION</span>
            <span className={styles.val}>2026 © Edition</span>
          </div>
          <div className={styles.col}>
            <span className={styles.label}>LOCAL TIME</span>
            <span className={styles.val}>{time}</span>
          </div>
          <div className={styles.col}>
            <span className={styles.label}>SOCIALS</span>
            <div className={styles.socials}>
              <MagneticButton><a href={personal.links.github} target="_blank" rel="noreferrer">GitHub</a></MagneticButton>
              <MagneticButton>
                <a href={personal.links.linkedin} target="_blank" rel="noreferrer" className={styles.linkedinLink}>
                  <Image src="/logos/linkedin.png" alt="" aria-hidden="true" width={20} height={20} />
                  LinkedIn
                </a>
              </MagneticButton>
              <MagneticButton><a href={personal.links.resume} target="_blank" rel="noreferrer">Resume</a></MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
