"use client";

import { useEffect, useState } from "react";

const FULL_TEXT = "Muhammad Aaryan Tahir";
const TYPE_INTERVAL = 85;
const COMPLETE_DELAY = 700;

export default function IntroLoader({ onDone }) {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    let doneTimer;
    const typeTimer = setInterval(() => {
      currentIndex += 1;
      setTypedText(FULL_TEXT.slice(0, currentIndex));

      if (currentIndex >= FULL_TEXT.length) {
        clearInterval(typeTimer);
        doneTimer = setTimeout(() => onDone?.(), COMPLETE_DELAY);
      }
    }, TYPE_INTERVAL);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d1224]">
      <p className="font-mono text-2xl font-semibold tracking-wide text-white md:text-4xl">
        {typedText}
        <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-pink-500 align-middle md:h-10" />
      </p>
    </div>
  );
}
