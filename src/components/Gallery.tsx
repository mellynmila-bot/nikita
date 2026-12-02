import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useT } from "../i18n";
import { IMAGES } from "../site.config";
import { Reveal, SmartImage } from "./utils";

const PICS = [
  { src: IMAGES.fachada, alt: "Fachada do Niquita Coffee Shop no Funchal" },
  { src: IMAGES.burger, alt: "Hambúrguer artesanal com queijo e milho" },
  { src: IMAGES.breakfast, alt: "Pequeno-almoço com panquecas, ovos mexidos e café gelado" },
  { src: IMAGES.interior, alt: "Interior acolhedor com madeira, tijolo e plantas" },
  { src: IMAGES.cake, alt: "Cheesecake de Oreo na vitrine" },
  { src: IMAGES.smoothie, alt: "Batido de chocolate gelado com natas" },
];

export function Gallery() {
  const { t } = useT();
  const [selIdx, setSelIdx] = useState<number | null>(null);

  const close = useCallback(() => setSelIdx(null), []);
  const prev = useCallback(() => {
    setSelIdx((i) => (i === null ? null : (i - 1 + PICS.length) % PICS.length));
  }, []);
  const next = useCallback(() => {
    setSelIdx((i) => (i === null ? null : (i + 1) % PICS.length));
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
    <section id="galeria" className="bg-[var(--forest)] px-4 py-20 text-[var(--cream)] md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard)]">
            {t.gallery.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-[var(--cream)]/80">{t.gallery.sub}</p>
        </Reveal>

        <div className="mt-10 columns-2 gap-3 md:columns-3 md:gap-5">
          {PICS.map((pic, i) => (
            <motion.button
              key={`gal-${i}`}
              type="button"
              layoutId={`gal-${i}`}
              onClick={() => setSelIdx(i)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileTap={{ scale: 0.98 }}
              className="mb-3 block w-full cursor-pointer overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-[var(--mustard)] md:mb-5"
              aria-label={pic.alt}
            >
              <SmartImage
                src={pic.src}
                alt={pic.alt}
                loading="lazy"
                className="w-full object-cover transition duration-500 hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={PICS[selIdx].alt}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              layoutId={`gal-${selIdx}`}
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
                src={PICS[selIdx].src}
                alt={PICS[selIdx].alt}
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
