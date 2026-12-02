import { useEffect, useRef, useState, type ReactElement } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { useT } from "../i18n";
import { IMAGES } from "../site.config";
import { STAGE_T, type StageId } from "../stages.i18n";
import { BurgerArt, CakeArt, CoffeeArt, PancakeArt, ShakeArt, VeganArt } from "./FoodArt";

const DURATION = 6500;

const STAGES: { id: StageId; Art: () => ReactElement; bg: string; photos: [string, string] }[] = [
  {
    id: "burgers",
    Art: BurgerArt,
    bg: "#2F5B3E",
    photos: ["https://i.ibb.co/4HRK5nw/unnamed.webp", "https://i.ibb.co/N6stxdJc/unnamed-12.webp"],
  },
  { id: "cakes", Art: CakeArt, bg: "#4A3220", photos: [IMAGES.cake, IMAGES.breakfast] },
  {
    id: "coffee",
    Art: CoffeeArt,
    bg: "#7A5232",
    photos: ["https://i.ibb.co/s8Fqc4z/unnamed-17.webp", "https://i.ibb.co/d401hXB2/unnamed-15.webp"],
  },
  { id: "breakfast", Art: PancakeArt, bg: "#2A4A35", photos: [IMAGES.breakfast, IMAGES.cake] },
  {
    id: "smoothies",
    Art: ShakeArt,
    bg: "#5A3A2A",
    photos: ["https://i.ibb.co/zVpFvXHf/unnamed-14.webp", "https://i.ibb.co/LGpQWMq/unnamed-5.webp"],
  },
  { id: "vegan", Art: VeganArt, bg: "#1F3A2B", photos: [IMAGES.interior, IMAGES.fachada] },
];

function Bubble({ src, className, delay }: { src: string; className: string; delay: number }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;

  return (
    <motion.img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setOk(false)}
      className={`pointer-events-none absolute h-20 w-20 rounded-full border-4 border-[var(--mustard)] object-cover shadow-xl sm:h-24 sm:w-24 md:h-32 md:w-32 ${className}`}
      initial={{ scale: 0, rotate: -30, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 14, delay }}
    />
  );
}

export function FoodShowcase() {
  const { t, lang } = useT();
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.35 });
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  const auto = inView && !paused && !reduce;

  useEffect(() => {
    if (!inView) setPaused(false);
  }, [inView]);

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => {
      setI((v) => (v + 1) % STAGES.length);
      setReplay((r) => r + 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [i, auto]);

  const go = (n: number) => {
    setI((n + STAGES.length) % STAGES.length);
    setReplay((r) => r + 1);
  };

  const s = STAGES[i];
  const [, title, desc] = STAGE_T[lang][s.id];

  return (
    <div
      ref={wrap}
      onPointerDown={() => setPaused(true)}
      className="relative mt-10 overflow-hidden rounded-[2.5rem] text-[var(--cream)] shadow-2xl"
    >
      <motion.div
        className="absolute inset-0"
        animate={{ backgroundColor: s.bg }}
        transition={{ duration: 0.8 }}
      />

      {/* Separadores */}
      <div role="tablist" className="no-scrollbar relative z-10 flex gap-2 overflow-x-auto p-4 md:p-6">
        {STAGES.map((x, n) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === n}
            onClick={() => go(n)}
            className={`relative min-h-[44px] shrink-0 cursor-pointer overflow-hidden whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
              i === n
                ? "bg-[var(--mustard)] text-[var(--charcoal)]"
                : "bg-white/10 text-[var(--cream)] hover:bg-white/15"
            }`}
          >
            {STAGE_T[lang][x.id][0]}
            {i === n && auto && (
              <motion.span
                key={`${i}-${replay}`}
                className="absolute inset-x-0 bottom-0 h-1 origin-left bg-black/35"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="relative z-10 grid items-center gap-6 p-4 pb-8 md:grid-cols-2 md:gap-10 md:p-10">
        {/* Ilustração + fotos (desliza para mudar; toca para repetir) */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          style={{ touchAction: "pan-y" }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(i + 1);
            else if (info.offset.x > 60) go(i - 1);
          }}
          className="relative mx-auto aspect-square w-full max-w-[440px] cursor-grab active:cursor-grabbing"
        >
          <motion.div
            className="absolute inset-[5%] bg-white/10"
            animate={{
              borderRadius: [
                "45% 55% 60% 40% / 50% 40% 60% 50%",
                "58% 42% 40% 60% / 42% 58% 42% 58%",
                "45% 55% 60% 40% / 50% 40% 60% 50%",
              ],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${s.id}-${replay}`}
              className="absolute inset-0 cursor-pointer"
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={() => setReplay((r) => r + 1)}
            >
              <div className="absolute inset-[8%]">
                <s.Art />
              </div>
              <Bubble src={s.photos[0]} className="bottom-0 left-0 md:-bottom-2 md:-left-6" delay={0.5} />
              <Bubble src={s.photos[1]} className="right-0 top-0 md:-right-6" delay={0.8} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Texto */}
        <div className="min-h-[200px] text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <h3 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">{title}</h3>
              <p className="mx-auto mt-4 max-w-md text-lg text-[var(--cream)]/85 md:mx-0">{desc}</p>
              <a href="#reservar" className="btn btn-primary mt-7">
                {t.hero.book}
              </a>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center justify-center gap-2 md:justify-start" aria-hidden="true">
            {STAGES.map((x, n) => (
              <span
                key={x.id}
                className={`h-2 rounded-full transition-all ${
                  i === n ? "w-8 bg-[var(--mustard)]" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
