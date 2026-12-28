// ベルトの前に立つ人の絵。個人サイトの本人アイコンと同じ比率・同じ顔のつくりで描く
const SKIN = "#fccb9c";
const SKIN_SHADE = "#f2ae79";
const LINE = "#b96f4c";

function Face() {
  return (
    <g>
      <circle cx="252" cy="336" r="15" fill="#1d1f24" />
      <circle cx="408" cy="336" r="15" fill="#1d1f24" />
      <circle cx="205" cy="392" r="34" fill="#f59f86" opacity=".45" />
      <circle cx="455" cy="392" r="34" fill="#f59f86" opacity=".45" />
      <path d="M322 352 310 408h16" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** ボブの担当者 */
export function PersonBob() {
  return (
    <svg viewBox="0 0 660 807" aria-hidden="true">
      <path
        d="M330 40C190 40 112 138 108 282c-3 104-18 178-44 232 60 34 130 30 170 8h192c40 22 110 26 170-8-26-54-41-128-44-232C548 138 470 40 330 40Z"
        fill="#5b3326"
      />
      <path d="M252 480h156v110l-78 76-78-76Z" fill={SKIN_SHADE} />
      <path d="M0 807c4-120 40-170 110-196l132-52c20 44 50 66 88 66s68-22 88-66l132 52c70 26 106 76 110 196Z" fill="#ffc93c" />
      <path d="M242 559c20 44 50 66 88 66s68-22 88-66l26 12c-18 58-60 90-114 90s-96-32-114-90Z" fill="#eaa91c" />
      <path d="M118 807c2-46 8-80 20-108M542 807c-2-46-8-80-20-108" fill="none" stroke="#eaa91c" strokeWidth="7" strokeLinecap="round" />
      <path d="M170 300c0-120 60-186 160-186s160 66 160 186c0 130-62 226-160 226S170 430 170 300Z" fill={SKIN} />
      <path d="M160 356c-10-150 48-254 170-254s180 104 170 254c-14-50-30-88-54-116-70 14-160 6-214-24-28 34-60 74-72 140Z" fill="#6d3f2e" />
      <path d="M232 216c40 24 100 34 160 30" fill="none" stroke="#5b3326" strokeWidth="7" strokeLinecap="round" />
      <path d="M216 292q34-20 66-6M378 286q34-14 66 6" fill="none" stroke="#5b3326" strokeWidth="13" strokeLinecap="round" />
      <Face />
      <path d="M284 448q46 34 92 0Z" fill="#fff" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}
