"use client";

import MarqueeLib from "react-fast-marquee";
import { skills } from "@/utils/data";
import styles from "./Marquee.module.scss";

export default function Marquee() {
  return (
    <section className={styles.section} aria-label="Skills marquee" data-reveal="section">
      <MarqueeLib speed={45} gradient={false} pauseOnHover={true}>
        <div className={styles.track}>
          {skills.map((skill, index) => (
            <span key={`${skill}-${index}`} className={styles.item}>
              <span className={styles.dot}>•</span>
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </MarqueeLib>
    </section>
  );
}

