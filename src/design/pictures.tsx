import type { CSSProperties, ReactNode } from "react";

// 事業内容・制作例の絵。色はサイトごとの変数を使うので、両サイトで同じ絵を共有できる
const INK = "var(--d-ink)";
const BLUE = "var(--d-pic-blue)";
const YELLOW = "var(--d-pic-yellow)";
const STAMP = "var(--d-stamp)";
const PALE = "var(--d-pic-pale)";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

function Hanko({ x, y, r = 34 }: { x: number; y: number; r?: number }) {
  return (
    <g className="p-box p-stamp">
      <g transform={`rotate(-14 ${x} ${y})`}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={STAMP} strokeWidth={r * 0.15} />
        <text x={x} y={y + r * 0.27} textAnchor="middle" fontSize={r * 0.76} fontWeight="900" fill={STAMP}>
          承認
        </text>
      </g>
    </g>
  );
}

function Lines({ x, y, widths, color = PALE, gap = 20 }: { x: number; y: number; widths: number[]; color?: string; gap?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height="9" rx="4.5" fill={color} />
      ))}
    </>
  );
}

const PICTURES = {
  // 予約アプリ：カレンダーの画面と回数券
  app: (
    <>
      <rect x="112" y="34" width="190" height="330" rx="26" fill={INK} />
      <rect x="124" y="48" width="166" height="316" rx="14" fill="#fff" />
      <rect x="124" y="48" width="166" height="50" rx="14" fill={BLUE} />
      <text x="207" y="81" textAnchor="middle" fontSize="20" fontWeight="900" fill={INK}>
        体験予約
      </text>
      {Array.from({ length: 20 }, (_, i) => {
        const x = 138 + (i % 5) * 29;
        const y = 116 + Math.floor(i / 5) * 32;
        const on = i === 7 || i === 13;
        return (
          <g key={i} className={on ? "p-box p-pop" : undefined} style={at(on ? 3 : 0)}>
            <rect x={x} y={y} width="22" height="24" rx="6" fill={on ? STAMP : PALE} />
          </g>
        );
      })}
      <rect x="138" y="254" width="138" height="36" rx="18" fill={INK} />
      <g transform="rotate(-9 350 214)">
        <g className="p-box p-pop" style={at(2)}>
          <rect x="246" y="152" width="200" height="118" rx="12" fill="#fff" />
          <rect x="246" y="152" width="200" height="34" rx="12" fill={YELLOW} />
          <text x="346" y="176" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>
            回数券
          </text>
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={276 + (i % 4) * 46} cy={209 + Math.floor(i / 4) * 34} r="12" fill={i < 3 ? STAMP : PALE} />
          ))}
        </g>
      </g>
    </>
  ),
  // 提案を人が承認し、台帳に残す
  approve: (
    <>
      <g className="p-box p-pop">
        <path d="M54 58h270a18 18 0 0 1 18 18v104a18 18 0 0 1-18 18H112l-34 30v-30H54a18 18 0 0 1-18-18V76a18 18 0 0 1 18-18Z" fill="#fff" />
        <Lines x={64} y={86} widths={[196, 236, 150]} color={INK} gap={26} />
      </g>
      <Hanko x={312} y={176} r={46} />
      <g className="p-box p-pop" style={at(4)}>
        <rect x="196" y="236" width="254" height="120" rx="10" fill="#fff" />
        <rect x="196" y="236" width="254" height="28" rx="10" fill={BLUE} />
        <path d="M196 292h254M282 264v92M366 264v92" stroke={PALE} strokeWidth="4" />
        <rect x="208" y="273" width="58" height="10" rx="5" fill={INK} />
        <rect x="296" y="273" width="54" height="10" rx="5" fill={INK} />
        <circle cx="408" cy="278" r="9" fill={STAMP} />
      </g>
    </>
  ),
  // 検索順位が落ちたページを見つける
  search: (
    <>
      <rect x="44" y="44" width="330" height="236" rx="16" fill="#fff" />
      <path d="M78 236h262M78 192h262M78 148h262M78 104h262" stroke={PALE} strokeWidth="4" />
      <path
        className="p-draw"
        pathLength={1}
        d="M80 112 128 98l46 18 46-22 42 44 40 66 38 20"
        fill="none"
        stroke={BLUE}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="p-box p-pop" style={at(6)}>
        <path d="m366 262 62 64" stroke={INK} strokeWidth="26" strokeLinecap="round" />
        <circle cx="312" cy="206" r="72" fill={YELLOW} fillOpacity=".35" stroke={INK} strokeWidth="17" />
        <path d="M312 166v46" stroke={STAMP} strokeWidth="15" strokeLinecap="round" />
        <circle cx="312" cy="240" r="9" fill={STAMP} />
      </g>
    </>
  ),
  // 音声が投稿文になる
  voice: (
    <>
      {[46, 92, 140, 74, 168, 112, 58, 128, 84].map((h, i) => (
        <rect
          key={i}
          className="p-box p-grow"
          style={at(i)}
          x={36 + i * 24}
          y={160 - h / 2}
          width="14"
          height={h}
          rx="7"
          fill={i % 3 === 1 ? STAMP : INK}
        />
      ))}
      <g className="p-box p-pop" style={at(5)}>
        <path d="M262 74h166a18 18 0 0 1 18 18v138a18 18 0 0 1-18 18H330l-36 34v-34h-32a18 18 0 0 1-18-18V92a18 18 0 0 1 18-18Z" fill="#fff" />
        <circle cx="280" cy="110" r="16" fill={BLUE} />
        <Lines x={306} y={106} widths={[74]} color={INK} />
        <Lines x={266} y={146} widths={[154, 154, 96]} gap={24} />
      </g>
    </>
  ),
  // チャットに配属されたAI社員
  chat: (
    <>
      <rect x="40" y="34" width="400" height="330" rx="20" fill="#fff" />
      <rect x="40" y="34" width="92" height="330" rx="20" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="58" y={62 + i * 34} width={i === 1 ? 56 : 44} height="12" rx="6" fill={i === 1 ? YELLOW : "#fff"} opacity={i === 1 ? 1 : 0.5} />
      ))}
      <g className="p-box p-pop">
        <rect x="152" y="58" width="50" height="50" rx="14" fill={BLUE} />
        <circle cx="168" cy="80" r="5" fill={INK} />
        <circle cx="186" cy="80" r="5" fill={INK} />
        <path d="M168 92q9 7 18 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M177 58V46" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <circle cx="177" cy="44" r="6" fill={STAMP} />
        <rect x="216" y="58" width="196" height="92" rx="14" fill={PALE} />
        <text x="232" y="86" fontSize="17" fontWeight="900" fill={INK}>
          週次レポートの
        </text>
        <text x="232" y="110" fontSize="17" fontWeight="900" fill={INK}>
          下書きができました
        </text>
        <rect x="232" y="124" width="112" height="9" rx="4.5" fill={INK} opacity=".25" />
      </g>
      <g className="p-box p-pop" style={at(4)}>
        <rect x="214" y="170" width="148" height="48" rx="14" fill={YELLOW} />
        <text x="288" y="200" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>
          確認します
        </text>
        <circle cx="390" cy="194" r="24" fill="#fbc795" />
        <path d="M366 192c0-30 48-30 48 0-14-2-24-8-28-14-4 8-12 12-20 14Z" fill={INK} />
      </g>
      <g className="p-box p-pop" style={at(7)}>
        <rect x="152" y="238" width="50" height="50" rx="14" fill={BLUE} />
        <circle cx="168" cy="260" r="5" fill={INK} />
        <circle cx="186" cy="260" r="5" fill={INK} />
        <path d="M168 272q9 7 18 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <rect x="216" y="238" width="170" height="48" rx="14" fill={PALE} />
        <rect x="232" y="257" width="124" height="10" rx="5" fill={INK} opacity=".25" />
      </g>
    </>
  ),
  // フォームから台帳・チャットへ
  flow: (
    <>
      <path
        d="M118 160h112q28 0 28-28v-6q0-28 28-28h70M230 160q28 0 28 28v8q0 28 28 28h70"
        fill="none"
        stroke={INK}
        strokeWidth="17"
      />
      <path
        className="p-draw"
        pathLength={1}
        d="M118 160h112q28 0 28-28v-6q0-28 28-28h70"
        fill="none"
        stroke={YELLOW}
        strokeWidth="7"
      />
      <g className="p-box p-pop">
        <rect x="34" y="72" width="136" height="176" rx="14" fill="#fff" />
        <rect x="52" y="94" width="66" height="12" rx="6" fill={INK} />
        {[0, 1].map((i) => (
          <rect key={i} x="52" y={120 + i * 36} width="100" height="24" rx="6" fill={PALE} />
        ))}
        <rect x="52" y="200" width="100" height="30" rx="15" fill={STAMP} />
      </g>
      <g className="p-box p-pop" style={at(5)}>
        <rect x="334" y="38" width="118" height="112" rx="14" fill="#fff" />
        <rect x="334" y="38" width="118" height="30" rx="14" fill={BLUE} />
        <path d="M334 96h118M334 122h118M376 68v82M414 68v82" stroke={PALE} strokeWidth="4" />
      </g>
      <g className="p-box p-pop" style={at(7)}>
        <path d="M350 176h86a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16h-46l-26 24v-24h-14a16 16 0 0 1-16-16v-64a16 16 0 0 1 16-16Z" fill="#fff" />
        <Lines x={354} y={202} widths={[78, 58]} color={INK} gap={26} />
      </g>
    </>
  ),
  // 業務システム：大きい画面と小さい画面
  system: (
    <>
      <rect x="36" y="46" width="334" height="228" rx="16" fill="#fff" />
      <rect x="36" y="46" width="334" height="34" rx="16" fill={INK} />
      <circle cx="58" cy="63" r="6" fill={STAMP} />
      <circle cx="78" cy="63" r="6" fill={YELLOW} />
      <rect x="54" y="98" width="70" height="158" rx="8" fill={PALE} />
      {[34, 58, 46, 78, 64, 92].map((h, i) => (
        <rect key={i} className="p-bottom p-grow" style={at(i)} x={144 + i * 34} y={196 - h} width="22" height={h} rx="4" fill={i === 5 ? STAMP : BLUE} />
      ))}
      <Lines x={144} y={216} widths={[196, 150]} />
      <g className="p-box p-pop" style={at(5)}>
        <rect x="330" y="122" width="112" height="200" rx="18" fill={INK} />
        <rect x="339" y="133" width="94" height="178" rx="10" fill="#fff" />
        <circle cx="386" cy="172" r="22" fill={YELLOW} />
        <path d="m376 172 8 8 14-16" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={354} y={212} widths={[64, 64, 40]} />
        <rect x="354" y="278" width="64" height="20" rx="10" fill={STAMP} />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

// 一覧用の正方形の小さな絵（120×120）
const MINIS = {
  reel: (
    <>
      <rect x="36" y="14" width="48" height="92" rx="10" fill={INK} />
      <rect x="41" y="20" width="38" height="80" rx="6" fill="#fff" />
      <text x="60" y="56" textAnchor="middle" fontSize="30" fontWeight="900" fill={STAMP}>
        ?
      </text>
      <g className="p-box p-pop">
        <circle cx="60" cy="78" r="13" fill={INK} />
        <path d="m56 71 11 7-11 7Z" fill="#fff" />
      </g>
    </>
  ),
  carousel: (
    <>
      <rect x="50" y="28" width="54" height="64" rx="7" fill={INK} />
      <rect x="34" y="28" width="54" height="64" rx="7" fill={BLUE} stroke="#fff" strokeWidth="3" />
      <g className="p-box p-pop">
        <rect x="16" y="28" width="56" height="64" rx="7" fill="#fff" />
        <path d="m16 78 18-20 14 14 10-9 14 14v8a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7Z" fill={STAMP} />
        <circle cx="56" cy="44" r="7" fill={YELLOW} />
      </g>
    </>
  ),
  score: (
    <>
      <rect x="26" y="16" width="68" height="88" rx="7" fill="#fff" />
      <rect x="37" y="28" width="38" height="6" rx="3" fill={INK} />
      <rect x="37" y="41" width="46" height="5" rx="2.5" fill={PALE} />
      <g className="p-box p-stamp" fill="none" stroke={STAMP} strokeWidth="5" strokeLinecap="round">
        <circle cx="63" cy="74" r="21" />
        <circle cx="63" cy="74" r="10" />
      </g>
    </>
  ),
  drill: (
    <>
      <rect x="30" y="12" width="60" height="96" rx="11" fill={INK} />
      <rect x="35" y="19" width="50" height="82" rx="6" fill="#fff" />
      {[34, 22, 38, 14].map((w, i) => (
        <g key={i}>
          <rect x="41" y={29 + i * 17} width="38" height="8" rx="4" fill={PALE} />
          <rect className="p-left p-widen" style={at(i)} x="41" y={29 + i * 17} width={w} height="8" rx="4" fill={i === 2 ? STAMP : BLUE} />
        </g>
      ))}
    </>
  ),
  quiz: (
    <>
      <g className="p-box p-pop">
        <rect x="12" y="32" width="46" height="56" rx="8" fill="#fff" />
        <circle cx="35" cy="60" r="13" fill="none" stroke={BLUE} strokeWidth="7" />
      </g>
      <g className="p-box p-pop" style={at(2)}>
        <rect x="62" y="32" width="46" height="56" rx="8" fill="#fff" />
        <path d="m74 49 22 22m0-22L74 71" stroke={STAMP} strokeWidth="7" strokeLinecap="round" />
      </g>
    </>
  ),
  video: (
    <>
      <rect x="12" y="26" width="96" height="68" rx="9" fill={INK} />
      <g className="p-box p-pop">
        <circle cx="60" cy="53" r="17" fill={STAMP} />
        <path d="m55 44 15 9-15 9Z" fill="#fff" />
      </g>
      <rect className="p-left p-widen" x="28" y="79" width="64" height="7" rx="3.5" fill={YELLOW} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type PictureName = keyof typeof PICTURES;
export type MiniName = keyof typeof MINIS;

export function Picture({ name }: { name: PictureName }) {
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {PICTURES[name]}
    </svg>
  );
}

export function Mini({ name }: { name: MiniName }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {MINIS[name]}
    </svg>
  );
}
