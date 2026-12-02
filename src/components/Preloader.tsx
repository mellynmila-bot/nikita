import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Preloader() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("niquita_seen");
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    const id = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("niquita_seen", "1");
      } catch {
        // ignore storage errors
      }
    }, 1350);
    return () => clearTimeout(id);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--forest)]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="relative">
            <svg
              viewBox="0 0 80 80"
              className="h-24 w-24"
              fill="none"
              stroke="#F5B400"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="40" cy="40" r="34" strokeWidth="3" opacity=".4" />
              <motion.path
                d="M26 56V24L54 56V24"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, ease: "easeInOut" }}
              />
            </svg>
            {[0, 0.45, 0.9].map((d, i) => (
              <span
                key={i}
                className="steam absolute -top-3 h-4 w-1 rounded-full bg-[var(--cream)]/70"
                style={{ left: 26 + i * 13, animationDelay: `${d}s` }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
