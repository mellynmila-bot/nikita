import { useEffect } from "react";
import { motion } from "motion/react";
import { Instagram } from "lucide-react";
import { useT } from "../i18n";
import { SITE, IMAGES } from "../site.config";
import { NiquitaLogo, Reveal, SmartImage } from "./utils";

export function InstagramSection() {
  const { t } = useT();

  useEffect(() => {
    if (!SITE.reelUrl) return;
    const id = "ig-embed";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      s.onload = () => (window as any).instgrm?.Embeds.process();
      document.body.appendChild(s);
    } else {
      (window as any).instgrm?.Embeds.process();
    }
  }, []);

  return (
    <section id="instagram" className="bg-[var(--cream)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.ig.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-5xl" style={{ textWrap: "balance" }}>
            {t.ig.title}
          </h2>
          <p className="mt-3 text-[#5b5240]">{t.ig.sub}</p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-6"
          >
            <Instagram size={18} /> {t.ig.follow}
          </a>
        </Reveal>

        <div className={SITE.reelUrl ? "grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2" : "mx-auto w-full max-w-md"}>
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={{ once: true }}
            whileHover={{ rotate: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[2rem] border-[6px] border-[var(--charcoal)] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 p-4">
              <NiquitaLogo className="h-12 w-12 shrink-0" />
              <div className="min-w-0 text-sm leading-tight">
                <b className="block truncate">@{SITE.instagram}</b>
                <span className="text-[#5b5240] tabular-nums">
                  {SITE.instagramStats.posts} {t.ig.posts} · {SITE.instagramStats.followers} {t.ig.followers}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-0.5">
              {IMAGES.ig.map((src, idx) => (
                <a
                  key={`ig-${idx}`}
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square overflow-hidden"
                  aria-label={`${SITE.name} Instagram ${idx + 1}`}
                >
                  <SmartImage
                    src={src}
                    alt={`Publicação ${idx + 1} de @${SITE.instagram}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 hover:scale-110"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {SITE.reelUrl && (
            <div className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-2xl">
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={SITE.reelUrl}
                data-instgrm-version="14"
                style={{ margin: 0, width: "100%", minWidth: 0 }}
              >
                <a href={SITE.reelUrl}>{t.ig.reel}</a>
              </blockquote>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
