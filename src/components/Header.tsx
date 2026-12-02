import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { useT, LANGS } from "../i18n";
import { SITE, waLink } from "../site.config";
import { NiquitaLogo } from "./utils";

export function Header() {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  const links = [
    ["ementa", t.nav.menu],
    ["servicos", t.nav.services],
    ["galeria", t.nav.gallery],
    ["casa", t.nav.about],
    ["mapa", t.nav.find],
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-[var(--forest)]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:gap-8 md:px-8">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5 text-[var(--cream)] whitespace-nowrap"
          aria-label={SITE.name}
        >
          <NiquitaLogo className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg font-extrabold tracking-tight">Niquita</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--cream)]/90 lg:flex">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--mustard)] focus-visible:outline-none focus-visible:text-[var(--mustard)]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div
            className="flex rounded-full bg-white/10 p-0.5 text-[11px] font-bold text-[var(--cream)]"
            role="group"
            aria-label="Language"
          >
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`relative min-h-[32px] min-w-[32px] rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                  lang === l ? "text-[var(--charcoal)]" : "hover:text-[var(--mustard)]"
                }`}
              >
                {lang === l && (
                  <motion.span
                    layoutId="langpill"
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[var(--mustard)]"
                  />
                )}
                <span className="relative z-10">{l}</span>
              </button>
            ))}
          </div>

          <a href="#reservar" className="btn btn-primary hidden !min-h-[40px] !px-5 !py-2 text-sm md:inline-flex">
            {t.nav.book}
          </a>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-[var(--cream)] lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--forest)] p-6"
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="ml-auto grid h-11 w-11 place-items-center text-[var(--cream)]"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={26} />
            </button>

            <nav className="mt-4 flex flex-1 flex-col justify-center gap-3">
              {[...links, ["reservar", t.nav.book] as const].map(([id, label], i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="font-display text-4xl font-extrabold text-[var(--cream)] active:text-[var(--mustard)] sm:text-5xl"
                >
                  {label}
                </motion.a>
              ))}
            </nav>

            <a
              href={waLink()}
              className="btn btn-primary w-full"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
