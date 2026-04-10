"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("lumora_intro_seen")) {
      return;
    }

    const showTimeout = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    const hideTimeout = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem("lumora_intro_seen", "1");
    }, 1250);

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-[#fbf6f2]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42 }}
        >
          <div className="space-y-4 text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-3xl tracking-wide text-lumora-brown"
            >
              LUMORA
            </motion.p>
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-lumora-rose/30">
              <motion.span
                className="block h-full rounded-full bg-lumora-brown"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <p className="text-xs uppercase tracking-[0.26em] text-lumora-muted">
              Preparing Your Glow Ritual
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
