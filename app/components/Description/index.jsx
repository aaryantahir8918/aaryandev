import { about, personal } from "@/utils/data";
import Image from "next/image";
import { BodyReveal, CaptionReveal, HeadingReveal } from "../TextReveal";
import Marquee from "../Marquee";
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
            <Image src="/logos/linkedin.png" alt="" aria-hidden="true" width={20} height={20} />
            LinkedIn profile
          </a>
        </div>
        <Marquee variant="spacer" />
      </div>
    </section>
  );
}
