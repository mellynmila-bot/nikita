import { motion, useScroll, useVelocity, useSpring, useTransform } from "motion/react";
import { useT } from "../i18n";

export function BigMarquee({ reverse = false, dark = false }: { reverse?: boolean; dark?: boolean }) {
  const { t } = useT();
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skew = useTransform(v, [-2000, 2000], [-6, 6], { clamp: true });
  const words = [...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <motion.div
      style={{ skewX: skew }}
      className={`overflow-hidden py-5 ${
        dark ? "bg-[var(--mustard)] text-[var(--charcoal)]" : "bg-[var(--forest)] text-[var(--cream)]"
      }`}
      aria-hidden="true"
    >
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {words.map((w, i) => (
              <span
                key={i}
                className="font-display flex items-center text-[3rem] font-extrabold uppercase leading-none md:text-[5.5rem]"
              >
                {w}
                <span className={`mx-6 text-[0.5em] ${dark ? "text-[var(--forest)]" : "text-[var(--mustard)]"}`}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
