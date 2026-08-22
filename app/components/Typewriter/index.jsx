"use client";

import { useState, useEffect } from "react";
import styles from "./Typewriter.module.scss";

export default function Typewriter({ strings, typingSpeed = 40, deletingSpeed = 20, pauseTime = 2000 }) {
  const [text, setText] = useState("");
  const [loopNum, setLoopNum] = useState(0);
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    const fullText = strings[loopNum % strings.length];
    let timer;

    if (phase === "typing") {
      if (text === fullText) {
        setPhase("pausing");
      } else {
        const delay = (text === "" && loopNum === 0) ? 3200 : typingSpeed;
        timer = setTimeout(() => {
          setText(fullText.substring(0, text.length + 1));
        }, delay);
      }
    } else if (phase === "pausing") {
      timer = setTimeout(() => {
        setPhase("deleting");
      }, pauseTime);
    } else if (phase === "deleting") {
      if (text === "") {
        setPhase("waiting");
      } else {
        timer = setTimeout(() => {
          setText(fullText.substring(0, text.length - 1));
        }, deletingSpeed);
      }
    } else if (phase === "waiting") {
      timer = setTimeout(() => {
        setLoopNum((prev) => prev + 1);
        setPhase("typing");
      }, 500);
    }

    return () => clearTimeout(timer);
  }, [text, phase, loopNum, strings, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={styles.typewriter}>
      {text}
      <span className={styles.cursor}>|</span>
    </span>
  );
}
