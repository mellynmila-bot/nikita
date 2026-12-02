import { useT } from "../i18n";
import { SITE } from "../site.config";
import { NiquitaLogo } from "./utils";

export function Footer() {
  const { t } = useT();

  return (
    <footer className="bg-[var(--charcoal)] px-4 pb-28 pt-14 text-[var(--cream)] md:px-8 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <NiquitaLogo className="h-10 w-10 shrink-0" />
            <b className="font-display text-xl">Niquita Coffee Shop</b>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--cream)]/75">
            {SITE.address.street}
            <br />
            {SITE.address.postalCode} {SITE.address.city}, {SITE.address.region}
          </p>
        </div>

        <div className="text-sm text-[var(--cream)]/85">
          <b className="text-[var(--mustard)]">{t.cards.hours}</b>
          <p className="mt-2 leading-relaxed tabular-nums">
            {t.cards.week}
            <br />
            {t.cards.weekend}
          </p>
        </div>

        <div className="text-sm text-[var(--cream)]/85">
          <b className="text-[var(--mustard)]">{t.footer.contact}</b>
          <p className="mt-2 leading-relaxed">
            <a href={`tel:${SITE.phoneTel}`} className="hover:text-[var(--mustard)]">
              {SITE.phoneDisplay}
            </a>
            <br />
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--mustard)]"
            >
              @{SITE.instagram}
            </a>
          </p>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-5 text-xs text-[var(--cream)]/55">
        © 2026 Niquita Coffee Shop. {t.footer.rights} · {t.footer.made}
      </p>
    </footer>
  );
}
