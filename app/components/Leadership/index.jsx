"use client";

import { leadership } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import { FiUsers, FiCompass, FiShield, FiBookOpen } from "react-icons/fi";
import styles from "./Leadership.module.scss";

const icons = [FiCompass, FiUsers, FiShield, FiBookOpen];

export default function Leadership() {
  return (
    <section id="leadership" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Initiatives & Mentorship</CaptionReveal>
        <HeadingReveal as="h2" text="Leadership & Community" className={styles.heading} />
        
        <div className={styles.grid}>
          {leadership.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <article key={item.title} className={styles.card} data-reveal="line">
                <div className={styles.iconWrap}>
                  <Icon className={styles.icon} />
                </div>
                <div className={styles.body}>
                  <span className={styles.org}>{item.organization}</span>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.description}>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
