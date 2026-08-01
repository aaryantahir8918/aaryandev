"use client";

import { useState } from "react";
import IntroLoader from "./intro-loader";

export default function HomeWithIntro({ children }) {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <IntroLoader onDone={() => setShowIntro(false)} />}
      <div className={`transition-opacity duration-700 ${showIntro ? "opacity-0" : "opacity-100"}`}>
        {children}
      </div>
    </>
  );
}
