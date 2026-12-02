import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import { useT } from "../i18n";
import { IMAGES, waLink } from "../site.config";
import { SplitWords, Leaf, OpenBadge, SmartImage } from "./utils";

const THEMES = [
  { id: "burgers", bg: "#1F3A2B", blob: "#2F5B3E", img: IMAGES.burger },
  { id: "breakfast", bg: "#4A3220", blob: "#7A5232", img: IMAGES.breakfast },
  { id: "cakes", bg: "#2B1D17", blob: "#5A3A2A", img: IMAGES.cake },
  { id: "smoothies", bg: "#2A4A35", blob: "#4F7A55", img: IMAGES.smoothie },
] as const;

const BLOBS = [
  "M300,40 C440,30 560,130 570,270 C580,420 470,560 310,570 C150,580 40,470 35,320 C30,170 150,50 300,40 Z",
  "M320,50 C470,60 580,170 560,310 C545,450 430,575 285,560 C140,545 30,430 50,280 C70,140 180,40 320,50 Z",
  "M280,35 C430,25 575,150 565,300 C555,445 440,580 295,565 C150,550 25,440 40,295 C55,150 135,45 280,35 Z",
];

export function Hero() {
  const { t } = useT();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.24]);
  const plateRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const th = THEMES[i];

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % THEMES.length), 4800);
    return () => clearInterval(id);
  }, [reduce, i]);

  return (
    <section id="inicio" ref={ref} className="relative min-h-[100svh] overflow-hidden text-[var(--cream)]">
      <motion.div
        className="absolute inset-0"
        animate={{ backgroundColor: th.bg }}
        transition={{ duration: 0.9 }}
      />

      {/* Organic morphing blob */}
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-[28%] top-[18%] h-[115vw] w-[115vw] md:-right-[8%] md:top-[6%] md:h-[78vh] md:w-[78vh]"
        aria-hidden="true"
      >
        <motion.path
          animate={{ d: BLOBS[i % 3], fill: th.blob }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>

      <Leaf
        className="floaty pointer-events-none absolute left-[-30px] top-24 h-36 text-[var(--moss)] opacity-70"
        style={{ ["--r" as string]: "-20deg" }}
      />
      <Leaf
        className="floaty pointer-events-none absolute bottom-48 right-[-20px] h-32 text-[var(--sage)] opacity-40"
        style={{ ["--r" as string]: "30deg", animationDelay: "1.2s" }}
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-rows-[1fr_auto] px-4 pb-8 pt-24 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-8">
          <motion.div style={reduce ? undefined : { y: textY }}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard)]">
              {t.hero.eyebrow}
            </p>
            <h1
              className="font-display text-[clamp(2.25rem,4.8vw,4.5rem)] font-extrabold leading-[0.98]"
              style={{ textWrap: "balance" }}
            >
              <SplitWords text={t.hero.title} delay={0.15} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="mt-5 max-w-md text-base leading-relaxed text-[var(--cream)]/90 md:text-lg"
            >
              {t.hero.sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a href="#reservar" className="btn btn-primary">
                {t.hero.book}
              </a>
              <a href="#ementa" className="btn btn-ghost">
                {t.hero.menu}
              </a>
            </motion.div>
            <div className="mt-6">
              <OpenBadge dark />
            </div>
          </motion.div>

          {/* Dish spotlight */}
          <div className="relative mx-auto grid aspect-square w-[76vw] max-w-[490px] place-items-center pb-4">
            <motion.div
              style={reduce ? undefined : { scale: plateScale, rotate: plateRotate }}
              className="relative h-full w-full"
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={th.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.78, rotate: -22 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.08, rotate: 18 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SmartImage
                    src={th.img}
                    alt={t.themes[th.id]}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full rounded-full border-[6px] border-[var(--mustard)] object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)]"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Dish theme selector */}
            <div
              className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/45 p-1.5 backdrop-blur-md"
              role="group"
              aria-label="Destaques da casa"
            >
              {THEMES.map((x, idx) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={t.themes[x.id]}
                  aria-pressed={i === idx}
                  className={`relative h-11 w-11 cursor-pointer overflow-hidden rounded-full border-2 transition-transform duration-200 ${
                    i === idx ? "scale-110 border-[var(--mustard)]" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <SmartImage src={x.img} alt={t.themes[x.id]} loading="eager" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.span
                key={th.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute -top-2 right-0 rounded-full bg-[var(--mustard)] px-4 py-1.5 text-sm font-extrabold text-[var(--charcoal)] shadow-md md:right-4"
              >
                {t.themes[th.id]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Location & quick action cards */}
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {[
            { Icon: MapPin, title: t.cards.where, text: t.cards.whereText, href: "#mapa", external: false },
            {
              Icon: Clock,
              title: t.cards.hours,
              text: `${t.cards.week} · ${t.cards.weekend}`,
              href: "#mapa",
              external: false,
            },
            { Icon: MessageCircle, title: t.cards.book, text: t.cards.bookText, href: waLink(), external: true },
          ].map(({ Icon, title, text, href, external }, n) => (
            <motion.a
              key={title}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + n * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--mustard)] text-[var(--charcoal)]">
                <Icon size={22} />
              </span>
              <span className="min-w-0">
                <b className="block text-xs font-bold uppercase tracking-wider text-[var(--mustard)]">{title}</b>
                <span className="block truncate text-sm text-[var(--cream)]/95">{text}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
