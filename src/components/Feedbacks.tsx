import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useT, type Lang } from "../i18n";
import { SITE } from "../site.config";
import { Reveal } from "./utils";

/** true = mostra a etiqueta "Exemplo" (demo para o dono). Mudar para false SÓ com avaliações reais. */
const DEMO_REVIEWS = true;

const FEED_T: Record<
  Lang,
  { eyebrow: string; title: string; sub: string; demo: string; google: string; example: string }
> = {
  pt: {
    eyebrow: "Avaliações",
    title: "Quem entra, volta.",
    sub: "Algumas palavras de quem já passou pelo Niquita.",
    demo: "Exemplos ilustrativos. Serão substituídos pelas avaliações reais dos clientes.",
    google: "Ver avaliações no Google",
    example: "Exemplo",
  },
  en: {
    eyebrow: "Reviews",
    title: "Come once, come back.",
    sub: "A few words from people who stopped by Niquita.",
    demo: "Illustrative examples. They will be replaced by real customer reviews.",
    google: "See reviews on Google",
    example: "Example",
  },
  de: {
    eyebrow: "Bewertungen",
    title: "Wer kommt, kommt wieder.",
    sub: "Ein paar Worte von Gästen, die schon bei Niquita waren.",
    demo: "Beispielhafte Darstellung. Sie werden durch echte Gästebewertungen ersetzt.",
    google: "Bewertungen auf Google ansehen",
    example: "Beispiel",
  },
  es: {
    eyebrow: "Opiniones",
    title: "Quien viene, vuelve.",
    sub: "Unas palabras de quienes ya pasaron por Niquita.",
    demo: "Ejemplos ilustrativos. Serán sustituidos por opiniones reales de clientes.",
    google: "Ver opiniones en Google",
    example: "Ejemplo",
  },
};

const REVIEWS = [
  {
    name: "Marta S.",
    from: "Funchal",
    flag: "🇵🇹",
    text: "Vim buscar um café e acabei a comer a cheesecake de Oreo. Espaço giro, atendimento simpático e ficámos mais tempo do que pensávamos.",
  },
  {
    name: "Emily R.",
    from: "United Kingdom",
    flag: "🇬🇧",
    text: "Great spot for breakfast. The pancakes were delicious and the staff were super friendly. We came back the next day.",
  },
  {
    name: "Jonas K.",
    from: "Deutschland",
    flag: "🇩🇪",
    text: "Toller Burger und eine gemütliche Atmosphäre. Genau das Richtige nach einem Tag in Funchal.",
  },
  {
    name: "Lucía M.",
    from: "España",
    flag: "🇪🇸",
    text: "Pedimos arepa y pepito, todo muy rico. Además tienen opciones veganas, algo que se agradece mucho.",
  },
  {
    name: "Rui P.",
    from: "Câmara de Lobos",
    flag: "🇵🇹",
    text: "Os batidos são uma loucura e o ambiente é muito acolhedor. Bom para ir com amigos ou ficar um bocadinho com um café.",
  },
  {
    name: "Sophie L.",
    from: "France",
    flag: "🇫🇷",
    text: "Cosy place with wooden tables and plants. We loved the vegan options, we shared the vegan arepa and the empanada.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 / 5">
      {[0, 1, 2, 3, 4].map((k) => (
        <motion.span
          key={k}
          initial={{ scale: 0, rotate: -40 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 * k, type: "spring", stiffness: 300, damping: 12 }}
        >
          <Star size={18} className="fill-[var(--mustard)] text-[var(--mustard)]" />
        </motion.span>
      ))}
    </div>
  );
}

function Card({ r, label }: { r: (typeof REVIEWS)[number]; label: string }) {
  return (
    <figure className="relative mr-4 w-[300px] shrink-0 rounded-[2rem] bg-white p-6 shadow-[0_24px_50px_-30px_rgba(31,58,43,.7)] md:mr-6 md:w-[380px]">
      {DEMO_REVIEWS && (
        <span className="absolute right-5 top-5 rounded-full bg-[var(--cream)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8a7a58]">
          {label}
        </span>
      )}
      <Stars />
      <blockquote className="mt-3 text-[15px] leading-relaxed text-[var(--charcoal)] md:text-base">
        “{r.text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--forest)] font-display text-lg font-extrabold text-[var(--mustard)]">
          {r.name[0]}
        </span>
        <span className="text-sm leading-tight">
          <b className="block">{r.name}</b>
          <span className="text-[#6b6b6b]">
            {r.flag} {r.from}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse, label }: { items: typeof REVIEWS; reverse?: boolean; label: string }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="pause-on-touch fade-edges overflow-hidden py-3">
      <div className={`marquee-track marquee-slow ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {loop.map((r, i) => (
              <Card key={`${k}-${i}`} r={r} label={label} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Feedbacks() {
  const { lang } = useT();
  const f = FEED_T[lang];
  const mapsReviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

  return (
    <section id="avaliacoes" className="overflow-hidden bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {f.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {f.title}
          </h2>
          <div className="mt-4 flex justify-center">
            <Stars />
          </div>
          <p className="mx-auto mt-3 max-w-md text-[#5b5240]">{f.sub}</p>
        </Reveal>
      </div>

      <div className="mt-10">
        <Row items={REVIEWS} label={f.example} />
        <Row items={[...REVIEWS].reverse()} reverse label={f.example} />
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 text-center md:px-8">
        <a href={mapsReviews} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          {f.google}
        </a>
      </div>
    </section>
  );
}
