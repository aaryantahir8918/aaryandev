"use client";

import { useState, useEffect } from "react";
import styles from "./Typewriter.module.scss";

export default function Typewriter({ strings, typingSpeed = 40, pauseTime = 2000 }) {
  const [text, setText] = useState("");
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const fullText = strings[loopNum % strings.length];
    let timer;

    if (text === fullText) {
      // Done typing: wait 2 seconds, then wipe it clean and move to next string
      timer = setTimeout(() => {
        setText("");
        setLoopNum((prev) => prev + 1);
      }, pauseTime);
    } else if (text === "") {
      // Just starting a string: Wait 3.2s on first load (to sync with preloader), or 500ms on loops
      const speed = loopNum === 0 ? 3200 : 500; 
      timer = setTimeout(() => {
        setText(fullText.substring(0, 1));
      }, speed);
    } else {
      // In the middle of typing
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, loopNum, strings, typingSpeed, pauseTime]);

  return (
    <span className={styles.typewriter}>
      {text}
      <span className={styles.cursor}>|</span>
    </span>
  );
}
