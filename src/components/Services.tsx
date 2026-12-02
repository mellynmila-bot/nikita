import { motion } from "motion/react";
import { useT } from "../i18n";
import { IMAGES } from "../site.config";
import { Reveal, Leaf, SmartImage } from "./utils";

const IMG: Record<string, string> = {
  breakfast: IMAGES.breakfast,
  burgers: IMAGES.burger,
  cakes: IMAGES.cake,
  smoothies: IMAGES.smoothie,
  vegan: IMAGES.interior,
};

export function Services() {
  const { t } = useT();

  return (
    <section id="servicos" className="bg-[var(--paper)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.services.eyebrow}
          </p>
          <h2
            className="font-display mt-2 max-w-2xl text-4xl font-extrabold md:text-6xl"
            style={{ textWrap: "balance" }}
          >
            {t.services.title}
          </h2>
          <p className="mt-3 max-w-xl text-[#5b5240]">{t.services.sub}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {t.services.items.map((s, i) => {
            const isVegan = s.k === "vegan";
            return (
              <motion.article
                key={s.k}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 2) * 0.1, duration: 0.65 }}
                whileHover={{ y: -6, rotate: i % 2 ? 0.5 : -0.5 }}
                className={`group relative overflow-hidden rounded-[2rem] shadow-[0_24px_50px_-30px_rgba(31,58,43,.45)] ${
                  isVegan
                    ? "bg-[var(--moss)] text-[var(--cream)] md:col-span-6 md:grid md:grid-cols-2 md:items-center"
                    : "bg-white md:col-span-3"
                }`}
              >
                <div className={`overflow-hidden ${isVegan ? "aspect-[16/10] md:h-full" : "aspect-[16/10]"}`}>
                  <SmartImage
                    src={IMG[s.k]}
                    alt={s.t}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="relative p-6 md:p-8">
                  <h3 className="font-display text-2xl font-extrabold md:text-3xl">{s.t}</h3>
                  <p className={`mt-2.5 leading-relaxed ${isVegan ? "text-[var(--cream)]/90" : "text-[#5b5240]"}`}>
                    {s.d}
                  </p>
                </div>
                {isVegan && (
                  <Leaf className="pointer-events-none absolute right-6 top-6 h-16 text-[var(--sage)]/60" />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
