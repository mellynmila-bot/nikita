import { Navigation, Phone } from "lucide-react";
import { useT } from "../i18n";
import { SITE, mapsEmbed, routes } from "../site.config";
import { Reveal, OpenBadge } from "./utils";

export function MapSection() {
  const { t } = useT();

  return (
    <section id="mapa" className="bg-[var(--forest)] px-4 py-20 text-[var(--cream)] md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard)]">
            {t.map.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-5xl" style={{ textWrap: "balance" }}>
            {t.map.title}
          </h2>
          <p className="mt-3 text-[var(--cream)]/85">{t.map.sub}</p>

          <div className="mt-5">
            <OpenBadge dark />
          </div>

          <p className="mt-4 text-sm text-[var(--cream)]/85 tabular-nums">
            {t.cards.week}
            <br />
            {t.cards.weekend}
          </p>

          <div className="mt-7 grid gap-3">
            <a className="btn btn-primary" href={routes.google} target="_blank" rel="noopener noreferrer">
              <Navigation size={18} /> {t.map.google}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a className="btn btn-ghost" href={routes.waze} target="_blank" rel="noopener noreferrer">
                {t.map.waze}
              </a>
              <a className="btn btn-ghost" href={routes.apple} target="_blank" rel="noopener noreferrer">
                {t.map.apple}
              </a>
            </div>
            <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
              <Phone size={18} /> {t.map.call} {SITE.phoneDisplay}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <div className="overflow-hidden rounded-[2rem] border-[6px] border-[var(--mustard)] shadow-2xl">
            <iframe
              title="Mapa Niquita Coffee Shop"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full md:h-[520px]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
