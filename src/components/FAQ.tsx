import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useT } from "../i18n";
import { Reveal } from "./utils";

export function FAQ() {
  const { t } = useT();
  const [open, setOpen] = useState<number | null>(0);
  const items = t.faq.items.filter((x) => !x.a.includes("[["));

  return (
    <section id="faq" className="bg-[var(--cream)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.faq.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-5xl" style={{ textWrap: "balance" }}>
            {t.faq.title}
          </h2>
        </Reveal>

        <div className="mt-8 space-y-3">
          {items.map((it, i) => (
            <div key={it.q} className="rounded-3xl bg-white shadow-sm">
              <button
                type="button"
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <h3 className="font-display text-lg font-extrabold md:text-xl">{it.q}</h3>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-3xl leading-none text-[var(--mustard-deep)]"
                  aria-hidden="true"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 leading-relaxed text-[#5b5240]">{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
