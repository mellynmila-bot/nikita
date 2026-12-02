import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useT } from "../i18n";
import { IMAGES } from "../site.config";
import { Reveal, SmartImage } from "./utils";

const VEGAN = [
  ["Empanada Vegana", "4,99€"],
  ["Arepa Vegana", "8,99€"],
  ["Prego Vegano", "9,99€"],
  ["Nuggets Veganos", "9,99€"],
  ["Salada Vegana", "10,99€"],
  ["Cachapa Vegana", "13,99€"],
  ["Prato Vegano", "13,99€"],
  ["Prego no Prato Vegano", "13,99€"],
  ["Pepito Vegano", "13,99€"],
  ["Sobremesa Vegana (Açaí)", "9,99€"],
] as const;

const FAV_IMG = [
  IMAGES.burger,
  IMAGES.breakfast,
  IMAGES.cake,
  IMAGES.smoothie,
  IMAGES.interior,
  IMAGES.fachada,
];

export function MenuSection() {
  const { t } = useT();
  const [tab, setTab] = useState<"favs" | "vegan">("favs");

  return (
    <section id="ementa" className="bg-[var(--cream)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.menu.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.menu.title}
          </h2>
          <p className="mt-3 max-w-xl text-[#5b5240]">{t.menu.sub}</p>
        </Reveal>

        <div className="mt-8 inline-flex rounded-full bg-white p-1.5 shadow-sm" role="tablist" aria-label={t.menu.eyebrow}>
          {(["favs", "vegan"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className="relative min-h-[40px] cursor-pointer whitespace-nowrap px-6 py-2 text-sm font-bold"
            >
              {tab === k && (
                <motion.span
                  layoutId="menutab"
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-0 rounded-full bg-[var(--forest)]"
                />
              )}
              <span className={`relative z-10 ${tab === k ? "text-[var(--cream)]" : "text-[var(--charcoal)]"}`}>
                {k === "favs" ? t.menu.favs : t.menu.vegan}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "favs" ? (
            <motion.div
              key="f"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="no-scrollbar mt-8 flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible"
            >
              {t.menu.favItems.map((name, i) => (
                <motion.figure
                  key={name}
                  whileTap={{ scale: 0.98 }}
                  className="relative aspect-[4/5] w-[72vw] shrink-0 snap-center overflow-hidden rounded-[2rem] shadow-md md:w-auto"
                >
                  <SmartImage src={FAV_IMG[i]} alt={name} loading="lazy" className="h-full w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 font-display text-xl font-extrabold text-[var(--cream)]">
                    {name}
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="v"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="chalk chalk-text mt-8 p-6 md:p-12"
            >
              <h3 className="font-display text-center text-3xl font-extrabold tracking-wide uppercase md:text-5xl">
                {t.menu.veganTitle}
              </h3>
              <ul className="mx-auto mt-8 max-w-2xl">
                {VEGAN.map(([n, p], i) => (
                  <motion.li
                    key={n}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="chalk-line flex items-baseline justify-between gap-4 py-3 text-base md:text-xl"
                  >
                    <span>{n}</span>
                    <span className="font-bold tabular-nums text-[var(--mustard)]">{p}</span>
                  </motion.li>
                ))}
                <li className="flex justify-between py-3 text-base md:text-xl">
                  <span>{t.menu.extra}</span>
                  <span className="font-bold tabular-nums text-[var(--mustard)]">3,99€</span>
                </li>
              </ul>
              <p className="mt-5 text-center text-xs opacity-75">{t.menu.veganNote}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
