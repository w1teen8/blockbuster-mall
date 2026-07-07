"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMall } from "@/hooks/useMall";

export function SplashScreen() {
  const { info } = useMall();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0 z-[60] flex flex-col items-center justify-center gap-4"
          style={{ background: "var(--background)" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-display text-3xl"
            style={{ color: "var(--foreground)" }}
          >
            {info.shortName}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="h-1 w-24 origin-left rounded-full"
            style={{ background: "var(--primary)" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
