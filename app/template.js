"use client";

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import RoundedTransition from "./components/RoundedTransition";

export default function Template({ children }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <div key={pathname}>
        <RoundedTransition />
        {children}
      </div>
    </AnimatePresence>
  );
}
