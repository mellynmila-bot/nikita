import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useT } from "../i18n";
import { Reveal, SmartImage } from "./utils";

const GRID_PICS = [
  { src: "https://i.ibb.co/xKQV4Zfk/unnamed-1.jpg", alt: "Niquita Coffee Shop — Galeria 1" },
  { src: "https://i.ibb.co/QjrRs9LT/unnamed-16.webp", alt: "Niquita Coffee Shop — Galeria 2" },
  { src: "https://i.ibb.co/wFqtYP0R/unnamed.jpg", alt: "Niquita Coffee Shop — Galeria 3" },
  { src: "https://i.ibb.co/MyBRc0X8/unnamed-15.webp", alt: "Niquita Coffee Shop — Galeria 4" },
  { src: "https://i.ibb.co/zVpFvXHf/unnamed-14.webp", alt: "Niquita Coffee Shop — Galeria 5" },
  { src: "https://i.ibb.co/Gvw03BJ7/unnamed-13.webp", alt: "Niquita Coffee Shop — Galeria 6" },
];

const CAROUSEL_PICS = [
  { src: "https://i.ibb.co/N6stxdJc/unnamed-12.webp", alt: "Niquita Coffee Shop — Galeria 7" },
  { src: "https://i.ibb.co/whtkhkhV/unnamed-11.webp", alt: "Niquita Coffee Shop — Galeria 8" },
  { src: "https://i.ibb.co/r2Sc7LWJ/unnamed-10.webp", alt: "Niquita Coffee Shop — Galeria 9" },
  { src: "https://i.ibb.co/rKn3mLKm/unnamed-9.webp", alt: "Niquita Coffee Shop — Galeria 10" },
  { src: "https://i.ibb.co/1tDb2pYy/unnamed-8.webp", alt: "Niquita Coffee Shop — Galeria 11" },
  { src: "https://i.ibb.co/r2fKhYPB/unnamed-7.webp", alt: "Niquita Coffee Shop — Galeria 12" },
  { src: "https://i.ibb.co/8L1dgcKJ/unnamed-6.webp", alt: "Niquita Coffee Shop — Galeria 13" },
  { src: "https://i.ibb.co/LGpQWMq/unnamed-5.webp", alt: "Niquita Coffee Shop — Galeria 14" },
  { src: "https://i.ibb.co/gLSFQxFK/unnamed-4.webp", alt: "Niquita Coffee Shop — Galeria 15" },
  { src: "https://i.ibb.co/S8bz3DX/unnamed-3.webp", alt: "Niquita Coffee Shop — Galeria 16" },
  { src: "https://i.ibb.co/k2vnKxW7/unnamed-2.webp", alt: "Niquita Coffee Shop — Galeria 17" },
  { src: "https://i.ibb.co/4HRK5nw/unnamed.webp", alt: "Niquita Coffee Shop — Galeria 18" },
];

const ALL_PICS = [...GRID_PICS, ...CAROUSEL_PICS];

export function Gallery() {
  const { t } = useT();
  const [selIdx, setSelIdx] = useState<number | null>(null);

  const close = useCallback(() => setSelIdx(null), []);
  const prev = useCallback(() => {
    setSelIdx((i) => (i === null ? null : (i - 1 + ALL_PICS.length) % ALL_PICS.length));
  }, []);
  const next = useCallback(() => {
    setSelIdx((i) => (i === null ? null : (i + 1) % ALL_PICS.length));
  }, []);

  useEffect(() => {
    if (selIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selIdx, close, prev, next]);

  return (
    <section id="galeria" className="overflow-hidden bg-[var(--forest)] py-20 text-[var(--cream)] md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard)]">
            {t.gallery.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-[var(--cream)]/80">{t.gallery.sub}</p>
        </Reveal>

        {/* Grade principal com 6 fotos */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {GRID_PICS.map((pic, i) => (
            <motion.button
              key={`gal-grid-${i}`}
              type="button"
              onClick={() => setSelIdx(i)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileTap={{ scale: 0.98 }}
              className="aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-[var(--mustard)]"
              aria-label={pic.alt}
            >
              <SmartImage
                src={pic.src}
                alt={pic.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Carrossel infinito com as restantes fotos */}
      <div className="pause-on-touch fade-edges mt-8 overflow-hidden py-2">
        <div className="marquee-track marquee-slow">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0">
              {CAROUSEL_PICS.map((pic, idx) => (
                <button
                  key={`gal-car-${dup}-${idx}`}
                  type="button"
                  onClick={() => setSelIdx(GRID_PICS.length + idx)}
                  aria-label={pic.alt}
                  className="mr-3 aspect-[4/5] w-[190px] shrink-0 cursor-pointer overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-[var(--mustard)] md:mr-5 md:w-[250px]"
                >
                  <SmartImage
                    src={pic.src}
                    alt={pic.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={ALL_PICS[selIdx].alt}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              key={selIdx}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 60) prev();
                else if (info.offset.x < -60) next();
              }}
              className="relative max-h-[86svh] max-w-4xl overflow-hidden rounded-3xl"
            >
              <SmartImage
                src={ALL_PICS[selIdx].src}
                alt={ALL_PICS[selIdx].alt}
                loading="eager"
                className="max-h-[86svh] w-auto max-w-full rounded-3xl object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Fechar"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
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
