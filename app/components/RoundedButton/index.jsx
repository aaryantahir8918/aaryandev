"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "../MagneticButton";
import styles from "./RoundedButton.module.scss";

export default function RoundedButton({ children, href, target, rel, className = "", ...props }) {
  const circle = useRef(null);
  const timeline = useRef(null);
  
  useEffect(() => {
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(circle.current, { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" }, "enter")
      .to(circle.current, { top: "-150%", width: "125%", duration: 0.25 }, "exit");
  }, []);

  const handleMouseEnter = () => {
    timeline.current.tweenFromTo("enter", "exit");
  };

  const handleMouseLeave = () => {
    timeline.current.play();
  };

  const Content = (
    <div 
      className={`${styles.roundedButton} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <span className={styles.text}>{children}</span>
      <div ref={circle} className={styles.circle}></div>
    </div>
  );

  return (
    <MagneticButton>
      {href ? <a href={href} target={target} rel={rel}>{Content}</a> : Content}
    </MagneticButton>
  );
}
