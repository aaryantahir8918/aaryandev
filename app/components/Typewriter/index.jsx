"use client";

import { useState, useEffect } from "react";
import styles from "./Typewriter.module.scss";

export default function Typewriter({ strings, typingSpeed = 50, deletingSpeed = 30, pauseTime = 2000 }) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    // Small initial delay so it doesn't start typing while preloader is active
    let timer;
    const handleType = () => {
      const i = loopNum % strings.length;
      const fullText = strings[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && text === fullText) {
        typeSpeed = pauseTime;
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        typeSpeed = 500;
      }

      timer = setTimeout(handleType, typeSpeed);
    };

    // Delay start until entrance animation completes
    if (text === "" && loopNum === 0 && !isDeleting) {
      timer = setTimeout(handleType, 3000); 
    } else {
      timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, strings, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={styles.typewriter}>
      {text}
      <span className={styles.cursor}>|</span>
    </span>
  );
}
