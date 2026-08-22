"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/utils/data";
import styles from "./Marquee.module.scss";

const items = [...skills, ...skills, ...skills].join(" • ");

export default function Marquee() {
  const firstText = useRef(null);
  const secondText = useRef(null);
  const slider = useRef(null);
  const requestRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    let xPercent = 0;
    let direction = -1;
    
    gsap.to(slider.current, {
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
      xPercent += 0.05 * direction;
      requestRef.current = requestAnimationFrame(animate);
    }
    requestRef.current = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  return (
    <section className={styles.section} aria-label="Skills marquee">
      <div ref={slider} className={styles.slider}>
        <p ref={firstText}>{items} • </p>
        <p ref={secondText}>{items} • </p>
      </div>
    </section>
  );
}
