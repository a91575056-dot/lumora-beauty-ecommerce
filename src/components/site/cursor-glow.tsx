"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const syncTimeout = window.setTimeout(() => setEnabled(media.matches), 0);

    const onMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const onMediaChange = (next: MediaQueryListEvent) => {
      setEnabled(next.matches);
    };

    window.addEventListener("pointermove", onMove);
    media.addEventListener("change", onMediaChange);

    return () => {
      window.clearTimeout(syncTimeout);
      window.removeEventListener("pointermove", onMove);
      media.removeEventListener("change", onMediaChange);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 hidden h-44 w-44 rounded-full bg-lumora-rose/35 blur-3xl mix-blend-multiply lg:block"
      animate={{ x: position.x - 84, y: position.y - 84 }}
      transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.8 }}
    />
  );
}
