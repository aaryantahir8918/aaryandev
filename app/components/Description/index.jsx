import Image from "next/image";
import { about, personal, stats } from "@/utils/data";
import { BodyReveal, CaptionReveal, HeadingReveal } from "../TextReveal";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Description.module.scss";

export default function Description() {
  return (
    <section id="about" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <CaptionReveal className={styles.kicker}>About & Philosophy</CaptionReveal>
          <HeadingReveal
            as="h2"
            text="I engineer ideas into reliable, real-world systems."
            className={styles.heading}
          />

          <div className={styles.profileCard}>
            <div className={styles.avatarWrap}>
              <Image
                src="/profile.png"
                alt={personal.name}
                width={140}
                height={140}
                className={styles.avatar}
                priority
              />
            </div>
            <div className={styles.profileMeta}>
              <h4>{personal.name}</h4>
              <p className={styles.profileRole}>{personal.title}</p>
              <span className={styles.profileUniv}>{personal.university} • {personal.location}</span>
              <div className={styles.honorsList}>
                <span className={styles.honorBadge}>Dean’s List</span>
                <span className={styles.honorBadge}>Drexel Founder Scholar</span>
                <span className={styles.honorBadge}>STAR Scholar</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <BodyReveal className={styles.copy}>{about.intro}</BodyReveal>
          <BodyReveal className={styles.copy}>{about.detail}</BodyReveal>

          <div className={styles.statsGrid}>
            {stats.map((item, idx) => (
              <div key={idx} className={styles.statItem} data-reveal="line">
                <span className={styles.statValue}>{item.value}</span>
                <p className={styles.statLabel}>{item.label}</p>
              </div>
            ))}
          </div>

          <div className={styles.linkRow}>
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className={styles.aboutLink}
            >
              <span>Connect on LinkedIn</span>
              <FiArrowUpRight />
            </a>
            <a
              href={personal.links.github}
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryLink}
            >
              <span>GitHub Profile</span>
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

