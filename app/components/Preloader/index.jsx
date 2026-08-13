"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Preloader.module.scss";

const greetings = ["Hello", "Assalam-o-Alaikum", "Bonjour", "Hola", "Ciao", "Aaryan Tahir"];

export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => onDone?.(),
      });

      timeline.set(textRef.current, { autoAlpha: 1 });
      greetings.forEach((word, index) => {
        timeline.call(() => {
          if (textRef.current) textRef.current.textContent = word;
        });
        timeline.fromTo(textRef.current, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.18 });
        timeline.to(textRef.current, { y: -10, autoAlpha: 0, duration: 0.16 }, index === greetings.length - 1 ? "+=0.2" : "+=0.13");
      });

      timeline.to(rootRef.current, {
        clipPath: "inset(0% 0% 100% 0% round 0 0 100% 100%)",
        duration: 0.85,
        ease: "power4.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [onDone]);

  return (
    <div className={styles.preloader} ref={rootRef}>
      <span ref={textRef} className={styles.text} />
      <div className={styles.curve} />
    </div>
  );
}
