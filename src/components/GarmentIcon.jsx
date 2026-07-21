const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const renderers = {
  coat: () => (
    <>
      <path d="M40 24 L50 33 L60 24" {...stroke} />
      <path d="M28 33 L72 33 L80 96 L20 96 Z" {...stroke} />
      <path d="M28 33 L13 58 L20 96" {...stroke} />
      <path d="M72 33 L87 58 L80 96" {...stroke} />
      <path d="M50 42 L50 88" {...stroke} strokeWidth={1} strokeDasharray="0.5 6" />
    </>
  ),
  trench: () => (
    <>
      <path d="M40 24 L50 33 L60 24" {...stroke} />
      <path d="M28 33 L72 33 L80 96 L20 96 Z" {...stroke} />
      <path d="M28 33 L13 58 L20 96" {...stroke} />
      <path d="M72 33 L87 58 L80 96" {...stroke} />
      <path d="M22 66 L78 66" {...stroke} />
      <rect x="45" y="62" width="10" height="8" {...stroke} />
      <circle cx="44" cy="45" r="1.4" fill="currentColor" />
      <circle cx="44" cy="55" r="1.4" fill="currentColor" />
      <circle cx="44" cy="76" r="1.4" fill="currentColor" />
      <circle cx="56" cy="45" r="1.4" fill="currentColor" />
      <circle cx="56" cy="55" r="1.4" fill="currentColor" />
      <circle cx="56" cy="76" r="1.4" fill="currentColor" />
    </>
  ),
  jacket: () => (
    <>
      <path d="M43 25 L50 30 L57 25" {...stroke} />
      <path d="M30 30 L70 30 L76 82 L24 82 Z" {...stroke} />
      <path d="M30 30 L17 54 L23 82" {...stroke} />
      <path d="M70 30 L83 54 L77 82" {...stroke} />
      <path d="M50 33 L50 80" {...stroke} />
    </>
  ),
  knit: () => (
    <>
      <path d="M38 26 Q50 34 62 26" {...stroke} />
      <path d="M30 30 L70 30 L78 95 L22 95 Z" {...stroke} />
      <path d="M30 30 L17 52 L24 78" {...stroke} />
      <path d="M70 30 L83 52 L76 78" {...stroke} />
      <path d="M28 87 L72 87" {...stroke} strokeWidth={1.1} />
      <path d="M30 91 L70 91" {...stroke} strokeWidth={1.1} />
    </>
  ),
  turtleneck: () => (
    <>
      <rect x="42" y="16" width="16" height="14" rx="2" {...stroke} />
      <path d="M30 30 L70 30 L78 95 L22 95 Z" {...stroke} />
      <path d="M30 30 L17 52 L24 78" {...stroke} />
      <path d="M70 30 L83 52 L76 78" {...stroke} />
      <path d="M28 87 L72 87" {...stroke} strokeWidth={1.1} />
    </>
  ),
  cardigan: () => (
    <>
      <path d="M37 27 Q44 34 50 30" {...stroke} />
      <path d="M63 27 Q56 34 50 30" {...stroke} />
      <path d="M32 31 L48 31 L46 96 L20 96 Z" {...stroke} />
      <path d="M68 31 L52 31 L54 96 L80 96 Z" {...stroke} />
      <path d="M32 31 L18 54 L24 80" {...stroke} />
      <path d="M68 31 L82 54 L76 80" {...stroke} />
      <circle cx="49" cy="46" r="1.3" fill="currentColor" />
      <circle cx="49" cy="60" r="1.3" fill="currentColor" />
      <circle cx="49" cy="74" r="1.3" fill="currentColor" />
    </>
  ),
  shirt: () => (
    <>
      <path d="M42 24 L50 32 L58 24" {...stroke} />
      <path d="M33 28 L67 28 L73 90 L27 90 Z" {...stroke} />
      <path d="M33 28 L21 46 L27 62" {...stroke} />
      <path d="M67 28 L79 46 L73 62" {...stroke} />
      <path d="M50 36 L50 86" {...stroke} strokeWidth={1.1} />
      <circle cx="50" cy="46" r="1.2" fill="currentColor" />
      <circle cx="50" cy="58" r="1.2" fill="currentColor" />
      <circle cx="50" cy="70" r="1.2" fill="currentColor" />
    </>
  ),
  vest: () => (
    <>
      <path d="M40 24 L50 34 L60 24" {...stroke} />
      <path d="M34 26 Q28 32 32 40 L26 92 L74 92 L68 40 Q72 32 66 26" {...stroke} />
      <path d="M50 38 L50 88" {...stroke} strokeWidth={1.1} />
      <circle cx="50" cy="50" r="1.2" fill="currentColor" />
      <circle cx="50" cy="64" r="1.2" fill="currentColor" />
      <circle cx="50" cy="78" r="1.2" fill="currentColor" />
    </>
  ),
  trousers: () => (
    <>
      <path d="M30 18 L70 18 L70 26 L30 26 Z" {...stroke} />
      <path d="M33 24 L33 25" {...stroke} />
      <path d="M31 26 L28 96 L42 96 L50 40 L58 96 L72 96 L69 26 Z" {...stroke} />
      <path d="M35 20 L35 17 M50 20 L50 17 M65 20 L65 17" {...stroke} strokeWidth={1.1} />
    </>
  ),
  denim: () => (
    <>
      <path d="M30 18 L70 18 L70 26 L30 26 Z" {...stroke} />
      <path d="M31 26 L28 96 L42 96 L50 40 L58 96 L72 96 L69 26 Z" {...stroke} />
      <path d="M34 30 L30 90" {...stroke} strokeWidth={1} strokeDasharray="0.5 4" />
      <path d="M66 30 L70 90" {...stroke} strokeWidth={1} strokeDasharray="0.5 4" />
      <rect x="35" y="30" width="8" height="9" {...stroke} strokeWidth={1.1} />
    </>
  ),
  belt: () => (
    <>
      <path d="M8 44 L60 44 L60 58 L8 58 Z" {...stroke} />
      <rect x="60" y="41" width="20" height="20" rx="2" {...stroke} />
      <circle cx="70" cy="51" r="2.4" {...stroke} />
      <circle cx="20" cy="51" r="1.1" fill="currentColor" />
      <circle cx="30" cy="51" r="1.1" fill="currentColor" />
      <circle cx="40" cy="51" r="1.1" fill="currentColor" />
    </>
  ),
  scarf: () => (
    <>
      <path
        d="M50 12 C30 22 70 34 40 46 C18 56 62 66 44 80 C30 90 58 96 52 108"
        {...stroke}
      />
      <path d="M46 10 L54 10 M38 82 L48 84" {...stroke} strokeWidth={1.1} />
    </>
  ),
  cap: () => (
    <>
      <path d="M22 58 Q50 20 78 58" {...stroke} />
      <path d="M18 58 L82 58" {...stroke} />
      <path d="M50 58 L50 66 Q66 68 78 60" {...stroke} />
      <circle cx="50" cy="30" r="1.6" fill="currentColor" />
    </>
  ),
};

export default function GarmentIcon({ type, className = "" }) {
  const render = renderers[type] ?? renderers.knit;
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
      {render()}
    </svg>
  );
}
