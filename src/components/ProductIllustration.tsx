import type { ShoeKind } from "@/data/catalog";

type Props = { kind: ShoeKind; color: string; className?: string };

const SOLE = "#1e293b";

export default function ProductIllustration({ kind, color, className }: Props) {
  let shape: React.ReactNode;

  if (kind === "sports") {
    shape = (
      <>
        <path d="M18 90 Q18 104 34 104 L176 104 Q192 104 192 90 L192 84 L18 84Z" fill={SOLE} />
        <path d="M22 84 L22 50 Q22 42 31 42 L56 38 Q68 56 92 58 L124 62 Q164 66 188 84Z" fill={color} />
        <path d="M92 58 L98 50 M104 60 L110 52 M116 62 L122 54" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M22 72 L112 76" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" />
      </>
    );
  } else if (kind === "slipper") {
    shape = (
      <>
        <path d="M26 82 Q16 60 48 52 L152 50 Q192 52 186 80 Q180 100 148 100 L62 100 Q34 100 26 82Z" fill={color} />
        <path d="M66 68 Q104 28 146 62 L146 78 Q104 48 66 84Z" fill={SOLE} />
        <path d="M40 90 Q100 96 170 88" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" fill="none" />
      </>
    );
  } else if (kind === "formal") {
    shape = (
      <>
        <path d="M16 94 L186 94 L186 100 Q186 106 178 106 L24 106 Q16 106 16 100Z" fill={SOLE} />
        <path d="M24 94 L26 62 Q26 54 38 54 L56 54 Q72 72 102 72 L150 76 Q186 80 186 94Z" fill={color} />
        <path d="M104 72 L112 64 M116 74 L124 66 M128 76 L136 68" stroke="#fff" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  } else if (kind === "school") {
    shape = (
      <>
        <path d="M16 94 L186 94 L186 100 Q186 106 178 106 L24 106 Q16 106 16 100Z" fill="#475569" />
        <path d="M24 94 L24 48 Q24 40 36 40 L60 40 Q74 64 104 68 L150 74 Q186 78 186 94Z" fill={color} />
        <rect x="84" y="56" width="38" height="12" rx="3" fill="#fff" fillOpacity="0.9" />
        <path d="M92 62 L114 62" stroke={color} strokeWidth="2" />
      </>
    );
  } else {
    shape = (
      <>
        <path d="M22 90 Q20 78 42 72 L150 68 Q186 70 184 88 Q182 102 150 102 L50 102 Q26 102 22 90Z" fill={SOLE} />
        <path d="M64 76 L92 40 L112 42 L96 74Z" fill={color} />
        <path d="M110 72 L136 38 L154 44 L132 70Z" fill={color} />
        <path d="M150 70 Q172 58 178 76" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round" />
        <circle cx="124" cy="42" r="4" fill="#fde68a" />
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 200 120"
      className={className}
      role="img"
      aria-label={`${kind} footwear illustration`}
    >
      {shape}
    </svg>
  );
}
