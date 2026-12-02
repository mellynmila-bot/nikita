import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { CalendarCheck, Navigation, MessageCircle } from "lucide-react";
import { useT } from "../i18n";
import { waLink } from "../site.config";

export function StickyBar() {
  const { t } = useT();
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 650));

  return (
    <>
      {/* Mobile sticky bar */}
      <motion.div
        initial={false}
        animate={{ y: show ? 0 : 120, opacity: show ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-3 gap-2 rounded-[1.4rem] bg-[var(--forest)]/95 p-1.5 shadow-2xl backdrop-blur-md md:hidden"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href="#reservar"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl bg-[var(--mustard)] py-1.5 text-[11px] font-extrabold text-[var(--charcoal)]"
        >
          <CalendarCheck size={18} />
          <span>{t.sticky.book}</span>
        </a>
        <a
          href="#mapa"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-bold text-[var(--cream)]"
        >
          <Navigation size={18} />
          <span>{t.sticky.route}</span>
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-bold text-[var(--cream)]"
        >
          <MessageCircle size={18} />
          <span>{t.sticky.wa}</span>
        </a>
      </motion.div>

      {/* Desktop floating WhatsApp button */}
      <motion.a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        initial={false}
        animate={{ y: show ? 0 : 100, opacity: show ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-5 font-bold text-[#111b21] shadow-2xl md:inline-flex"
      >
        <MessageCircle size={22} />
        <span className="text-sm">WhatsApp</span>
      </motion.a>
    </>
  );
}
