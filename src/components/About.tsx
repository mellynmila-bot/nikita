import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useT } from "../i18n";
import { IMAGES } from "../site.config";
import { Reveal, SmartImage } from "./utils";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.22, 1]);
  return (
    <span className="mr-[0.26em] inline-block">
      <motion.span style={{ opacity: o }}>{w}</motion.span>
    </span>
  );
}

export function About() {
  const { t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const { scrollYProgress: imgProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const words = t.about.p1.split(" ");
  const imgY = useTransform(imgProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="casa" className="relative overflow-hidden bg-[var(--paper)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div ref={ref}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.about.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.about.title}
          </h2>
          <p className="mt-6 text-xl leading-relaxed md:text-2xl">
            {words.map((w, i) => (
              <Word
                key={`${w}-${i}`}
                w={w}
                p={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              />
            ))}
          </p>
          <Reveal>
            <p className="mt-5 leading-relaxed text-[#5b5240]">{t.about.p2}</p>
          </Reveal>
        </div>

        <div className="relative pb-10 md:pb-0">
          <div className="wood aspect-[4/5] overflow-hidden rounded-[2.5rem] p-2 shadow-2xl">
            <motion.div style={{ y: imgY, scale: 1.12 }} className="h-full w-full overflow-hidden rounded-[2rem]">
              <SmartImage
                src={IMAGES.interior}
                alt="Interior do Niquita Coffee Shop no Funchal"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
          <Reveal delay={0.15} className="absolute -bottom-2 left-4 right-4 md:-bottom-8 md:-left-10 md:right-auto md:max-w-sm">
            <blockquote className="rounded-3xl bg-[var(--mustard)] p-6 shadow-xl">
              <span className="font-display block text-5xl font-extrabold leading-none text-[var(--forest)]" aria-hidden="true">
                “
              </span>
              <p className="font-display -mt-2 text-2xl font-extrabold leading-tight text-[var(--charcoal)]">
                {t.about.quote}
              </p>
              <footer className="mt-3 text-sm font-semibold text-[var(--forest)]">{t.about.by}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
