import { education, experiences } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <section id="experience" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Experience</CaptionReveal>
        <HeadingReveal as="h2" text="Career" className={styles.heading} />
        <div className={styles.timeline}>
          {experiences.map((item) => (
            <article key={item.company} className={styles.item} data-reveal="line">
              <h3>{item.company}</h3>
              <p className={styles.role}>{item.position}</p>
              <p className={styles.detail}>
                {Array.isArray(item.details) ? item.details.join(' ') : item.details}
              </p>
            </article>
          ))}
        </div>
        <div className={styles.education} data-reveal="line">
          <span>Education</span>
          <p>{typeof education === 'string' ? education : `${education.degree} — ${education.institution}`}</p>
        </div>
      </div>
    </section>
  );
}
