"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Description from "./components/Description";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import Marquee from "./components/Marquee";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import { sectionReveal } from "@/utils/animations";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const mainRef = useRef(null);

  useEffect(() => {
    const cleanup = sectionReveal(mainRef);
    return cleanup;
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <CustomCursor active={cursorActive} label={cursorLabel} />

      <div ref={mainRef} style={{ opacity: loading ? 0.001 : 1, transition: "opacity 0.4s ease" }}>
        <Header />
        <main
          onMouseEnter={() => {
            setCursorActive(false);
            setCursorLabel("");
          }}
        >
          <Hero />
          <Description />
          <Projects
            onProjectHover={(hovering) => {
              setCursorActive(hovering);
              setCursorLabel(hovering ? "View" : "");
            }}
          />
          <Marquee />
          <Experience />
          <Leadership />
          <Contact />
        </main>
      </div>
    </>
  );
}

