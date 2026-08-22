"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Preloader.module.scss";

const greetings = ["Hello", "Assalam-o-Alaikum", "Aaryan Tahir"];

export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Safety fallback so content is never blocked
    const fallbackTimer = setTimeout(() => {
      onDone?.();
    }, 2200);

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          clearTimeout(fallbackTimer);
          onDone?.();
        },
      });

      timeline.set(textRef.current, { autoAlpha: 1 });
      greetings.forEach((word, index) => {
        timeline.call(() => {
          if (textRef.current) textRef.current.textContent = word;
        });
        timeline.fromTo(
          textRef.current,
          { y: 15, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.22 }
        );
        timeline.to(
          textRef.current,
          { y: -10, autoAlpha: 0, duration: 0.18 },
          index === greetings.length - 1 ? "+=0.25" : "+=0.15"
        );
      });

      timeline.to(rootRef.current, {
        clipPath: "inset(0% 0% 100% 0% round 0 0 100% 100%)",
        duration: 0.7,
        ease: "power4.inOut",
      });
    }, rootRef);

    return () => {
      clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [onDone]);

  return (
    <div className={styles.preloader} ref={rootRef}>
      <span ref={textRef} className={styles.text} />
      <div className={styles.curve} />
    </div>
  );
}

