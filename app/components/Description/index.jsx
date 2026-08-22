import { about, personal } from "@/utils/data";
import { BodyReveal, CaptionReveal, HeadingReveal } from "../TextReveal";
import styles from "./Description.module.scss";

export default function Description() {
  return (
    <section id="about" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <div>
          <CaptionReveal className={styles.kicker}>About</CaptionReveal>
          <HeadingReveal as="h2" text="I engineer ideas into reliable, real-world systems." className={styles.heading} />
        </div>
        <div className={styles.content}>
          <BodyReveal className={styles.copy}>{about.intro}</BodyReveal>
          <BodyReveal className={styles.copy}>{about.detail}</BodyReveal>
          <a href={personal.links.linkedin} target="_blank" rel="noreferrer" className={styles.aboutLink}>
            About me
          </a>
        </div>
        <div className={styles.media} aria-hidden="true">
          <span>{personal.brand}</span>
        </div>
      </div>
    </section>
  );
}
