import { motion } from "motion/react";

const fb = { transformBox: "fill-box" as const, transformOrigin: "center" as const };
const fbBottom = { transformBox: "fill-box" as const, transformOrigin: "50% 100%" as const };
const fbTop = { transformBox: "fill-box" as const, transformOrigin: "50% 0%" as const };

const drop = (delay = 0, y = -280) => ({
  initial: { y, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { type: "spring" as const, stiffness: 170, damping: 13, delay },
});

const Spark = ({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <motion.path
      d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3Z"
      fill="#F5B400"
      style={fb}
      initial={{ scale: 0 }}
      animate={{ scale: [0, 1, 0.6, 1, 0], rotate: [0, 90] }}
      transition={{ delay, duration: 2.4, repeat: Infinity, repeatDelay: 0.8 }}
    />
  </g>
);

const Shadow = ({ delay = 0 }) => (
  <motion.ellipse
    cx="200"
    cy="346"
    rx="130"
    ry="13"
    fill="rgba(0,0,0,.28)"
    style={fb}
    initial={{ scaleX: 0.3, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 0.9, delay }}
  />
);

/* 1) HAMBÚRGUER — cai camada a camada e monta-se */
export function BurgerArt() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Hambúrguer">
      <Shadow />
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ delay: 2.4, duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.g {...drop(0.05)}>
          <path d="M88 298 H312 V310 Q312 332 290 332 H110 Q88 332 88 310 Z" fill="#D58A2E" />
        </motion.g>
        <motion.g {...drop(0.3)}>
          <rect x="80" y="266" width="240" height="34" rx="17" fill="#4E2B1B" />
          <rect x="96" y="272" width="90" height="6" rx="3" fill="rgba(255,255,255,.12)" />
        </motion.g>
        <motion.g {...drop(0.55)}>
          <path
            d="M78 250 H322 V262 H284 L272 284 Q266 290 260 284 L252 262 H132 L122 276 Q116 282 110 276 L104 262 H78 Z"
            fill="#F5B400"
          />
        </motion.g>
        <motion.g {...drop(0.8)}>
          <path
            d="M72 246 Q92 228 112 246 Q132 228 152 246 Q172 228 192 246 Q212 228 232 246 Q252 228 272 246 Q292 228 312 246 Q322 238 328 248 V252 H72 Z"
            fill="#6FA357"
          />
        </motion.g>
        <motion.g {...drop(1.05)}>
          <ellipse cx="150" cy="232" rx="44" ry="10" fill="#D9472B" />
          <ellipse cx="250" cy="232" rx="44" ry="10" fill="#D9472B" />
        </motion.g>
        <motion.g {...drop(1.3, -320)}>
          <path
            d="M84 224 C84 148 132 114 200 114 C268 114 316 148 316 224 Q316 234 304 234 H96 Q84 234 84 224 Z"
            fill="#E3A24A"
          />
          <path
            d="M120 164 Q150 130 200 128"
            stroke="rgba(255,255,255,.45)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          {[
            [160, 152, -20],
            [204, 140, 10],
            [246, 154, 25],
            [182, 178, 5],
            [228, 176, -15],
            [140, 194, 20],
            [262, 196, -10],
          ].map(([x, y, r], k) => (
            <motion.ellipse
              key={k}
              cx={x}
              cy={y}
              rx="7"
              ry="3.6"
              fill="#FFF3D2"
              transform={`rotate(${r} ${x} ${y})`}
              style={fb}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.9 + k * 0.06, type: "spring", stiffness: 300, damping: 12 }}
            />
          ))}
        </motion.g>
      </motion.g>
      <Spark x={78} y={120} delay={2.2} />
      <Spark x={330} y={170} s={0.8} delay={3} />
    </svg>
  );
}

/* 2) BOLO (cheesecake de Oreo) — sobe em camadas, chocolate escorre, Oreos saltam */
export function CakeArt() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Bolo">
      <motion.ellipse
        cx="200"
        cy="318"
        rx="150"
        ry="22"
        fill="#F6EEDC"
        style={fb}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      <ellipse cx="200" cy="314" rx="130" ry="14" fill="rgba(0,0,0,.08)" />
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ delay: 2.4, duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.rect
          x="108"
          y="282"
          width="184"
          height="26"
          rx="8"
          fill="#3E2A1D"
          style={fbBottom}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        />
        <motion.rect
          x="108"
          y="192"
          width="184"
          height="92"
          rx="4"
          fill="#FBF1DC"
          style={fbBottom}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
        />
        <rect x="108" y="192" width="34" height="92" fill="rgba(0,0,0,.05)" />
        <motion.path
          d="M106 178 H294 V200 H272 Q268 226 260 200 H212 Q208 240 200 200 H152 Q148 218 142 200 H106 Z"
          fill="#4A2A1A"
          style={fbTop}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 1.2, ease: "easeOut" }}
        />
        {[
          [162, 166, -12, 1.9],
          [240, 168, 14, 2.05],
        ].map(([x, y, r, d], k) => (
          <motion.g key={k} {...drop(d, -240)}>
            <g transform={`rotate(${r} ${x} ${y})`}>
              <rect x={x - 28} y={y - 12} width="56" height="10" rx="5" fill="#2B1B14" />
              <rect x={x - 24} y={y - 3} width="48" height="5" fill="#FBF1DC" />
              <rect x={x - 28} y={y + 1} width="56" height="10" rx="5" fill="#2B1B14" />
            </g>
          </motion.g>
        ))}
      </motion.g>
      <Spark x={92} y={150} delay={2.6} />
      <Spark x={316} y={128} s={0.8} delay={3.2} />
    </svg>
  );
}

/* 3) CAFÉ — a chávena serve-se, arte de leite e vapor em loop */
export function CoffeeArt() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Café">
      <motion.ellipse
        cx="200"
        cy="322"
        rx="132"
        ry="17"
        fill="#E9DDC8"
        style={fb}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.g {...drop(0.2, -240)}>
        <path
          d="M286 236 Q342 234 334 272 Q328 300 272 294"
          stroke="#F6EEDC"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M112 216 H288 L268 298 Q200 330 132 298 Z" fill="#F6EEDC" />
        <path d="M112 216 H150 L156 308 Q140 304 132 298 Z" fill="rgba(0,0,0,.06)" />
        <ellipse cx="200" cy="216" rx="88" ry="14" fill="#4A2A1A" />
      </motion.g>
      <motion.path
        d="M200 214 C186 202 174 216 200 228 C226 216 214 202 200 214 Z"
        fill="#F6EEDC"
        style={fb}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 220, damping: 12 }}
      />
      {[0, 1, 2].map((k) => (
        <motion.path
          key={k}
          d={`M${160 + k * 40} 196 C${144 + k * 40} 170 ${182 + k * 40} 158 ${164 + k * 40} 126`}
          stroke="#F6EEDC"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.85, 0], y: [0, -14, -26] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: 1.1 + k * 0.55, ease: "easeInOut" }}
        />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <motion.ellipse
          key={k}
          cx={120 + k * 54}
          cy="350"
          rx="6"
          ry="3.4"
          fill="#4A2A1A"
          style={fb}
          initial={{ scale: 0, y: -60 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 1.4 + k * 0.12, type: "spring", stiffness: 260, damping: 12 }}
        />
      ))}
      <Spark x={96} y={170} delay={2.4} />
    </svg>
  );
}

/* 4) PEQUENO-ALMOÇO (panquecas) — empilham-se, manteiga e calda a escorrer */
export function PancakeArt() {
  const ys = [284, 250, 216, 182];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Panquecas">
      <motion.ellipse
        cx="200"
        cy="334"
        rx="150"
        ry="20"
        fill="#F6EEDC"
        style={fb}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ delay: 2.6, duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        {ys.map((y, k) => (
          <motion.g key={y} {...drop(0.2 + k * 0.28)}>
            <rect x="96" y={y} width="208" height="36" rx="18" fill="#D98E3A" />
            <rect x="108" y={y + 4} width="184" height="10" rx="5" fill="rgba(255,255,255,.22)" />
          </motion.g>
        ))}
        <motion.rect x="172" y="154" width="56" height="26" rx="6" fill="#FFE08A" {...drop(1.5, -200)} />
        <motion.path
          d="M100 184 Q200 150 300 184 V196 Q296 224 286 196 Q278 240 266 196 H134 Q126 228 116 196 Q106 212 100 196 Z"
          fill="#8A3F1A"
          style={fbTop}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.9, duration: 1.1, ease: "easeOut" }}
        />
      </motion.g>
      {[
        [104, 120],
        [300, 140],
      ].map(([x, y], k) => (
        <Spark key={k} x={x} y={y} s={0.85} delay={2.6 + k * 0.5} />
      ))}
    </svg>
  );
}

/* 5) BATIDO — o copo enche, natas e palhinha */
export function ShakeArt() {
  const bowl = "M128 134 H272 C276 234 244 278 222 292 H178 C156 278 124 234 128 134 Z";
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Batido">
      <defs>
        <clipPath id="bowl">
          <path d={bowl} />
        </clipPath>
      </defs>
      <Shadow />
      <rect x="192" y="292" width="16" height="44" rx="4" fill="rgba(255,255,255,.35)" />
      <ellipse cx="200" cy="340" rx="54" ry="9" fill="rgba(255,255,255,.35)" />
      <g clipPath="url(#bowl)">
        <motion.rect
          x="110"
          width="180"
          fill="#E8D3B1"
          initial={{ y: 300, height: 0 }}
          animate={{ y: 196, height: 104 }}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
        />
        <motion.rect
          x="110"
          width="180"
          fill="#6B3A22"
          initial={{ y: 196, height: 0 }}
          animate={{ y: 146, height: 50 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
        />
        {[
          [160, 250],
          [210, 262],
          [186, 230],
          [236, 238],
        ].map(([x, y], k) => (
          <motion.circle
            key={k}
            cx={x}
            cy={y}
            r="5"
            fill="#3A241A"
            style={fb}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2 + k * 0.1 }}
          />
        ))}
        {[0, 1, 2].map((k) => (
          <motion.circle
            key={k}
            cx={160 + k * 36}
            cy="280"
            r="4"
            fill="rgba(255,255,255,.55)"
            animate={{ y: [0, -110], opacity: [0.7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 2 + k * 0.6 }}
          />
        ))}
      </g>
      <path d={bowl} fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.6)" strokeWidth="4" />
      {[
        { cy: 128, rx: 78, ry: 20, d: 1.9 },
        { cy: 104, rx: 58, ry: 18, d: 2.1 },
        { cy: 84, rx: 36, ry: 15, d: 2.3 },
      ].map((c) => (
        <motion.ellipse
          key={c.cy}
          cx="200"
          cy={c.cy}
          rx={c.rx}
          ry={c.ry}
          fill="#FFF8EA"
          style={fbBottom}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: c.d, type: "spring", stiffness: 220, damping: 12 }}
        />
      ))}
      <motion.path
        d="M238 150 L266 38"
        stroke="#F5B400"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 2.4, duration: 0.6 }}
      />
      <Spark x={96} y={150} delay={3} />
      <Spark x={318} y={200} s={0.8} delay={3.5} />
    </svg>
  );
}

/* 6) VEGANO — taça com folhas a crescer e tomates */
const VeganLeaf = ({
  x,
  y,
  r,
  delay,
  color = "#6FA357",
}: {
  x: number;
  y: number;
  r: number;
  delay: number;
  color?: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <motion.g
      animate={{ rotate: [0, 3, -3, 0] }}
      transition={{ delay: delay + 1, duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={fbBottom}
    >
      <motion.path
        d="M0 0 C-34 -40 -34 -96 0 -128 C34 -96 34 -40 0 0 Z"
        fill={color}
        style={fbBottom}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay, type: "spring", stiffness: 140, damping: 12 }}
      />
    </motion.g>
  </g>
);

export function VeganArt() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Prato vegano">
      <Shadow />
      <VeganLeaf x={200} y={250} r={0} delay={0.6} color="#7FB069" />
      <VeganLeaf x={190} y={252} r={-38} delay={0.8} color="#5E9453" />
      <VeganLeaf x={210} y={252} r={38} delay={1} color="#5E9453" />
      <VeganLeaf x={180} y={256} r={-72} delay={1.2} color="#A9BFA0" />
      <VeganLeaf x={220} y={256} r={72} delay={1.4} color="#A9BFA0" />
      <motion.g {...drop(0.1, -220)}>
        <path d="M96 238 H304 C304 306 262 336 200 336 C138 336 96 306 96 238 Z" fill="#F6EEDC" />
        <path
          d="M96 238 H132 C136 290 156 318 176 330 C130 318 98 290 96 238 Z"
          fill="rgba(0,0,0,.07)"
        />
        <rect x="92" y="230" width="216" height="14" rx="7" fill="#E9DDC8" />
      </motion.g>
      {[
        [150, 246],
        [200, 252],
        [250, 246],
      ].map(([x, y], k) => (
        <motion.circle
          key={k}
          cx={x}
          cy={y}
          r="13"
          fill="#D9472B"
          style={fb}
          initial={{ scale: 0, y: -40 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 1.7 + k * 0.15, type: "spring", stiffness: 260, damping: 11 }}
        />
      ))}
      <Spark x={96} y={130} delay={2.4} />
      <Spark x={310} y={110} s={0.8} delay={3} />
    </svg>
  );
}
