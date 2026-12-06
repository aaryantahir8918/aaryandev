"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { skills } from "@/utils/data";
import styles from "./Marquee.module.scss";

const iconNames = {
  "C/C++": "c-cpp",
  "GitLab CI/CD": "gitlab-ci-cd",
  "Hugging Face": "hugging-face",
  "Next.js": "next-js",
  "NVIDIA Jetson": "nvidia-jetson",
};

const repeatedSkills = [...skills, ...skills, ...skills];

function SkillItems({ textRef }) {
  return (
    <p ref={textRef} className={styles.skillList}>
      {repeatedSkills.map((skill, index) => {
        const iconName =
          iconNames[skill] ??
          skill.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

        return (
          <span className={styles.skill} key={`${skill}-${index}`}>
            <Image
              src={`/logos/${iconName}.png`}
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className={styles.skillLogo}
            />
            <span>{skill}</span>
          </span>
        );
      })}
    </p>
  );
}

export default function Marquee({ variant }) {
  const firstText = useRef(null);
  const secondText = useRef(null);
  const slider = useRef(null);
  const requestRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    let xPercent = 0;
    let direction = -1;
    
    const scrollAnimation = gsap.to(slider.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        scrub: 0.25,
        start: 0,
        end: window.innerHeight,
        onUpdate: e => direction = e.direction * -1
      },
      x: "-500px",
    });

    const animate = () => {
      if (xPercent < -100) {
        xPercent = 0;
      } else if (xPercent > 0) {
        xPercent = -100;
      }
      gsap.set(firstText.current, { xPercent: xPercent });
      gsap.set(secondText.current, { xPercent: xPercent });
      xPercent += 0.04 * direction;
      requestRef.current = requestAnimationFrame(animate);
    }
    requestRef.current = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(requestRef.current);
      scrollAnimation.scrollTrigger?.kill();
      scrollAnimation.kill();
    };
  }, []);

  return (
    <section
      className={`${styles.section} ${variant === "spacer" ? styles.spacer : ""}`}
      aria-label={variant === "spacer" ? undefined : "Skills marquee"}
      aria-hidden={variant === "spacer" ? true : undefined}
    >
      <div ref={slider} className={styles.slider}>
        <SkillItems textRef={firstText} />
        <SkillItems textRef={secondText} />
      </div>
    </section>
  );
}
