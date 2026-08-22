import { personal } from "@/utils/data";
import MagneticButton from "../MagneticButton";
import { HeadingReveal } from "../TextReveal";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <footer id="contact" className={styles.footer} data-reveal="section">
      <div className={styles.inner}>
        <HeadingReveal as="h2" text="Let's build something impactful together." className={styles.heading} />
        <div className={styles.links}>
          <MagneticButton>
            <a href={personal.links.email} target="_blank" rel="noreferrer">
              {personal.email}
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href={personal.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href={personal.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href={personal.links.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </MagneticButton>
        </div>
        <p className={styles.note}>
          AI Co-op at Susquehanna International Group (SIG) • Drexel University ECE
        </p>
      </div>
    </footer>
  );
}
