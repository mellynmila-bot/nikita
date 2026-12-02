import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send } from "lucide-react";
import { useT } from "../i18n";
import { waLink } from "../site.config";
import { hoursFor } from "../openStatus";
import { NiquitaLogo, Reveal } from "./utils";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

const slotsFor = (date: string) => {
  if (!date) return [];
  const wd = new Date(`${date}T12:00:00`).getDay();
  const h = hoursFor(wd);
  const out: string[] = [];
  for (let m = toMin(h.open); m <= toMin(h.close) - 60; m += 30) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
};

const TYPES_PT = ["reservar mesa", "fazer um pedido", "encomendar um bolo", "tirar uma dúvida"];
const WHERE_PT = ["", "no interior", "na esplanada"];

export function ReserveForm() {
  const { t } = useT();
  const today = new Date().toISOString().slice(0, 10);
  const [f, setF] = useState({
    type: 0,
    name: "",
    people: 2,
    date: "",
    time: "",
    where: 0,
    vegan: false,
    notes: "",
  });

  const set = (k: string, v: string | number | boolean) =>
    setF((p) => ({ ...p, [k]: v, ...(k === "date" ? { time: "" } : {}) }));

  const slots = useMemo(() => slotsFor(f.date), [f.date]);

  const msg = useMemo(() => {
    const d = f.date
      ? new Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long" }).format(
          new Date(`${f.date}T12:00:00`)
        )
      : "";
    const isBook = f.type === 0;
    let m = `Olá, Niquita! 👋\nQueria *${TYPES_PT[f.type]}*`;
    if (isBook) m += ` para *${f.people} ${f.people === 1 ? "pessoa" : "pessoas"}*`;
    if (d) m += `, ${isBook ? "para" : "para o dia"} *${d}*`;
    if (f.time) m += ` às *${f.time}*`;
    if (isBook && WHERE_PT[f.where]) m += `, *${WHERE_PT[f.where]}*`;
    m += ".";
    if (f.vegan) m += "\nPreciso de opção vegana. 🌱";
    if (f.notes.trim()) m += `\nNota: ${f.notes.trim()}`;
    m += `\n\nNome: ${f.name.trim() || "…"}\nObrigado! (enviado pelo site)`;
    return m;
  }, [f]);

  const [err, setErr] = useState(false);

  const handleSendClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!f.name.trim()) {
      e.preventDefault();
      setErr(true);
      document.getElementById("reserve-name")?.focus();
      return;
    }
    setErr(false);
  };

  const field =
    "w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-base outline-none transition focus:border-[var(--mustard)] focus:ring-2 focus:ring-[var(--mustard)]/40";

  return (
    <section id="reservar" className="bg-[var(--paper)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--mustard-deep)]">
            {t.form.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold md:text-6xl" style={{ textWrap: "balance" }}>
            {t.form.title}
          </h2>
          <p className="mt-3 max-w-xl text-[#5b5240]">{t.form.sub}</p>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Interactive Form */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold">{t.form.type}</label>
              <div className="flex flex-wrap gap-2">
                {t.form.types.map((x, i) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => set("type", i)}
                    aria-pressed={f.type === i}
                    className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition ${
                      f.type === i
                        ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--cream)]"
                        : "border-black/15 bg-white hover:border-[var(--forest)]/40"
                    }`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-bold" htmlFor="reserve-name">
                {t.form.name}
              </label>
              <input
                id="reserve-name"
                className={`${field} ${err ? "border-red-600" : ""}`}
                value={f.name}
                onChange={(e) => {
                  set("name", e.target.value);
                  if (err && e.target.value.trim()) setErr(false);
                }}
                autoComplete="given-name"
              />
              {err && <p className="mt-1 text-sm font-medium text-red-700">{t.form.missing}</p>}
            </div>

            {f.type === 0 && (
              <div className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-3">
                <span className="pl-1 text-sm font-bold">{t.form.people}</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    className="h-11 w-11 cursor-pointer rounded-full bg-[var(--cream)] text-xl font-bold transition hover:bg-[var(--mustard)]/30"
                    onClick={() => set("people", Math.max(1, f.people - 1))}
                    aria-label="Menos uma pessoa"
                  >
                    −
                  </button>
                  <b className="w-6 text-center text-lg tabular-nums">{f.people}</b>
                  <button
                    type="button"
                    className="h-11 w-11 cursor-pointer rounded-full bg-[var(--mustard)] text-xl font-bold transition hover:brightness-95"
                    onClick={() => set("people", Math.min(20, f.people + 1))}
                    aria-label="Mais uma pessoa"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="min-w-0">
                <label className="mb-1 block text-sm font-bold" htmlFor="reserve-date">
                  {t.form.date}
                </label>
                <input
                  id="reserve-date"
                  type="date"
                  min={today}
                  className={field}
                  value={f.date}
                  onChange={(e) => set("date", e.target.value)}
                />
              </div>
              <div className="min-w-0">
                <label className="mb-1 block text-sm font-bold" htmlFor="reserve-time">
                  {t.form.time}
                </label>
                <select
                  id="reserve-time"
                  className={field}
                  value={f.time}
                  onChange={(e) => set("time", e.target.value)}
                  disabled={!f.date}
                >
                  <option value="">{t.form.pick}</option>
                  {slots.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {f.type === 0 && (
              <div>
                <label className="mb-2 block text-sm font-bold">{t.form.where}</label>
                <div className="flex flex-wrap gap-2">
                  {t.form.wheres.map((x, i) => (
                    <button
                      key={x}
                      type="button"
                      onClick={() => set("where", i)}
                      aria-pressed={f.where === i}
                      className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition ${
                        f.where === i
                          ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--cream)]"
                          : "border-black/15 bg-white hover:border-[var(--forest)]/40"
                      }`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 bg-white p-3.5 text-sm font-bold">
              <input
                type="checkbox"
                className="h-5 w-5 accent-[var(--moss)]"
                checked={f.vegan}
                onChange={(e) => set("vegan", e.target.checked)}
              />
              <span>🌱 {t.form.vegan}</span>
            </label>

            <div>
              <label className="mb-1 block text-sm font-bold" htmlFor="reserve-notes">
                {t.form.notes}
              </label>
              <textarea
                id="reserve-notes"
                rows={2}
                className={field}
                value={f.notes}
                onChange={(e) => set("notes", e.target.value)}
              />
            </div>
          </div>

          {/* Real-time WhatsApp message preview */}
          <div className="md:sticky md:top-24 md:self-start">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#5b5240]">
              {t.form.preview}
            </p>
            <div className="overflow-hidden rounded-[2rem] border-[6px] border-[var(--charcoal)] shadow-2xl">
              <div className="flex items-center gap-3 bg-[#075E54] p-3.5 text-white">
                <NiquitaLogo className="h-9 w-9 shrink-0" />
                <div className="text-sm leading-tight">
                  <b>Niquita Coffee Shop</b>
                  <br />
                  <span className="text-xs opacity-85">WhatsApp</span>
                </div>
              </div>
              <div
                className="min-h-[290px] bg-[#ECE5DD] p-4"
                style={{
                  backgroundImage: "radial-gradient(rgba(0,0,0,.04) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={msg}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="ml-auto max-w-[88%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3.5 text-[15px] leading-relaxed text-[#111b21] shadow"
                  >
                    {msg.split(/(\*[^*]+\*)/g).map((p, i) =>
                      p.startsWith("*") ? <b key={i}>{p.slice(1, -1)}</b> : <span key={i}>{p}</span>
                    )}
                    <span className="mt-1 block text-right text-[11px] text-black/45">✓✓</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <a
              href={waLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSendClick}
              className="btn btn-primary mt-5 w-full text-lg"
            >
              <Send size={20} /> {t.form.send}
            </a>
            <p className="mt-3 text-center text-xs text-[#5b5240]">{t.form.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
