import { useT } from "../i18n";
import { Reveal } from "./utils";
import { FoodShowcase } from "./FoodShowcase";

export function Services() {
  const { t } = useT();

  return (
    <section id="servicos" className="bg-[var(--paper)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.services.eyebrow}
          </p>
          <h2
            className="font-display mt-2 max-w-2xl text-4xl font-extrabold md:text-6xl"
            style={{ textWrap: "balance" }}
          >
            {t.services.title}
          </h2>
          <p className="mt-3 max-w-xl text-[#5b5240]">{t.services.sub}</p>
        </Reveal>

        <FoodShowcase />
      </div>
    </section>
  );
}
