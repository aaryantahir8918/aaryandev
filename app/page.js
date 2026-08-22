"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Description from "./components/Description";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import { sectionReveal } from "@/utils/animations";

// Lazy load below-the-fold components to improve Initial Load JS
const Projects = dynamic(() => import("./components/Projects"), { ssr: false });
const Experience = dynamic(() => import("./components/Experience"));
const Contact = dynamic(() => import("./components/Contact"));
const Marquee = dynamic(() => import("./components/Marquee"));

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const mainRef = useRef(null);

  useEffect(() => {
    if (!loading) {
      const cleanup = sectionReveal(mainRef);
      return cleanup;
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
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
          <Experience />
          <Marquee />
          <Projects
            onProjectHover={(hovering) => {
              setCursorActive(hovering);
              setCursorLabel(""); 
            }}
          />
          <Contact />
        </main>
      </div>
    </>
  );
}
