import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { getOpenStatus } from "../openStatus";
import { useT } from "../i18n";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SplitWords({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span key={text} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block pr-[0.22em]"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Leaf({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path d="M50 118C20 96 6 64 14 30 22 10 40 2 50 2c10 0 28 8 36 28 8 34-6 66-36 88z" />
      <path d="M50 14v100" stroke="rgba(0,0,0,.18)" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function NiquitaLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#171612" />
      <circle cx="40" cy="40" r="34" fill="none" stroke="#F5B400" strokeWidth="2.5" opacity="0.45" />
      <path
        d="M26 56V24L54 56V24"
        fill="none"
        stroke="#F5B400"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SmartImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  fetchPriority,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`wood flex items-center justify-center ${className}`}
      >
        <NiquitaLogo className="h-14 w-14 opacity-90 shadow-lg rounded-full" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function OpenBadge({ dark = false }: { dark?: boolean }) {
  const { t } = useT();
  const [s, setS] = useState(() => getOpenStatus());

  useEffect(() => {
    const id = setInterval(() => setS(getOpenStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
        dark ? "text-[var(--cream)]/90" : "text-[var(--forest)]"
      }`}
    >
      <Clock size={14} className={s.isOpen ? "text-[var(--mustard)]" : "text-red-400"} aria-hidden="true" />
      <span>
        {s.isOpen
          ? `${t.status.open} · ${t.status.until} ${s.time}`
          : `${t.status.closed} · ${t.status.opensAt} ${s.time}`}
      </span>
    </div>
  );
}
