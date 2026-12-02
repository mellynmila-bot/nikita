import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, type MotionValue } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useT } from "../i18n";
import { Reveal, SmartImage } from "./utils";

const SPACE_PICS = [
  { src: "https://i.ibb.co/dwZ9bN88/unnamed-22.webp", alt: "O espaço do Niquita Coffee Shop — 1" },
  { src: "https://i.ibb.co/fdby4X3t/unnamed-21.webp", alt: "O espaço do Niquita Coffee Shop — 2" },
  { src: "https://i.ibb.co/FLtc2K7j/unnamed-20.webp", alt: "O espaço do Niquita Coffee Shop — 3" },
  { src: "https://i.ibb.co/d46VTJ40/unnamed-19.webp", alt: "O espaço do Niquita Coffee Shop — 4" },
  { src: "https://i.ibb.co/qM2SXq20/unnamed-18.webp", alt: "O espaço do Niquita Coffee Shop — 5" },
];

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

  const [selSpace, setSelSpace] = useState<number | null>(null);
  const closeSpace = useCallback(() => setSelSpace(null), []);
  const prevSpace = useCallback(() => {
    setSelSpace((i) => (i === null ? null : (i - 1 + SPACE_PICS.length) % SPACE_PICS.length));
  }, []);
  const nextSpace = useCallback(() => {
    setSelSpace((i) => (i === null ? null : (i + 1) % SPACE_PICS.length));
  }, []);

  useEffect(() => {
    if (selSpace === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSpace();
      if (e.key === "ArrowLeft") prevSpace();
      if (e.key === "ArrowRight") nextSpace();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selSpace, closeSpace, prevSpace, nextSpace]);

  return (
    <section id="casa" className="relative overflow-hidden bg-[var(--paper)] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div ref={ref}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.about.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.about.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed sm:text-xl md:text-2xl">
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

        <div className="relative">
          <div className="wood aspect-[4/5] overflow-hidden rounded-[2rem] p-2 shadow-2xl sm:rounded-[2.5rem]">
            <motion.div style={{ y: imgY, scale: 1.12 }} className="h-full w-full overflow-hidden rounded-[1.6rem] sm:rounded-[2rem]">
              <SmartImage
                src="https://i.ibb.co/GfnfJ3zc/unnamed-1.webp"
                alt="Interior do Niquita Coffee Shop no Funchal"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
          <Reveal delay={0.15} className="relative mx-2 -mt-10 md:absolute md:-bottom-8 md:-left-10 md:mx-0 md:mt-0 md:max-w-sm">
            <blockquote className="rounded-3xl bg-[var(--mustard)] p-5 shadow-xl sm:p-6">
              <span className="font-display block text-5xl font-extrabold leading-none text-[var(--forest)]" aria-hidden="true">
                “
              </span>
              <p className="font-display -mt-2 text-xl font-extrabold leading-tight text-[var(--charcoal)] sm:text-2xl">
                {t.about.quote}
              </p>
              <footer className="mt-3 text-sm font-semibold text-[var(--forest)]">{t.about.by}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>

      {/* O espaço do Niquita — carrossel infinito clicável */}
      <div className="mt-20 md:mt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
              {t.space.eyebrow}
            </p>
            <h3 className="font-display mt-2 text-3xl font-extrabold sm:text-4xl md:text-5xl" style={{ textWrap: "balance" }}>
              {t.space.title}
            </h3>
            <p className="mt-2 max-w-xl text-[#5b5240]">{t.space.sub}</p>
          </Reveal>
        </div>

        <div className="pause-on-touch fade-edges mt-8 overflow-hidden py-2">
          <div className="marquee-track marquee-slow">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0">
                {[...SPACE_PICS, ...SPACE_PICS].map((pic, idx) => {
                  const realIdx = idx % SPACE_PICS.length;
                  return (
                    <button
                      key={`space-${dup}-${idx}`}
                      type="button"
                      onClick={() => setSelSpace(realIdx)}
                      aria-label={pic.alt}
                      className="mr-3 aspect-[4/3] w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-md focus-visible:outline-2 focus-visible:outline-[var(--mustard)] sm:w-[300px] sm:rounded-3xl md:mr-5 md:w-[360px]"
                    >
                      <SmartImage
                        src={pic.src}
                        alt={pic.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selSpace !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={SPACE_PICS[selSpace].alt}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSpace}
          >
            <motion.div
              key={selSpace}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 60) prevSpace();
                else if (info.offset.x < -60) nextSpace();
              }}
              className="relative max-h-[86svh] max-w-4xl overflow-hidden rounded-3xl"
            >
              <SmartImage
                src={SPACE_PICS[selSpace].src}
                alt={SPACE_PICS[selSpace].alt}
                loading="eager"
                className="max-h-[86svh] w-auto max-w-full rounded-3xl object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={closeSpace}
              className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Fechar"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevSpace();
              }}
              className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-4"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextSpace();
              }}
              className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-4"
              aria-label="Foto seguinte"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
