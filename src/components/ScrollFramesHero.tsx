import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

const COUNT = 120;
const isMobile = () => window.matchMedia("(max-width: 768px)").matches;
const src = (n: number) => `${isMobile() ? "/frames-m" : "/frames"}/f_${String(n).padStart(4, "0")}.webp`;

// Componente opcional (Fase 2) para animação frame-a-frame no scroll quando os frames existirem em /public/frames/
export function ScrollFramesHero({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const last = useRef(-1);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });

  const draw = (idx: number) => {
    const c = canvas.current;
    const img = imgs.current[idx];
    if (!c || !img || !img.complete) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const r = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
    const w = img.naturalWidth * r;
    const h = img.naturalHeight * r;
    ctx.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
  };

  const resize = () => {
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = c.clientWidth * dpr;
    c.height = c.clientHeight * dpr;
    draw(Math.max(last.current, 0));
  };

  useEffect(() => {
    imgs.current = Array.from({ length: COUNT }, (_, i) => {
      const im = new Image();
      im.decoding = "async";
      im.src = src(i + 1);
      return im;
    });
    imgs.current[0].onload = () => {
      resize();
      draw(0);
      setReady(true);
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(COUNT - 1, Math.floor(v * COUNT));
    if (idx !== last.current) {
      last.current = idx;
      requestAnimationFrame(() => draw(idx));
    }
  });

  return (
    <section ref={wrap} className="relative h-[420svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--forest)]">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
