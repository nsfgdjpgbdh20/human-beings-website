import type { CSSProperties, ReactNode } from "react";

// 事業内容・制作例の絵。色の面に、業務画面の白いカードを重ねて見せる。中身はすべて架空の表示例。
// 色はサイトごとの変数を使うので、両サイトで同じ絵を共有できる
const INK = "var(--d-ink)";
const MUTED = "var(--d-muted)";
const LINE = "var(--d-line)";
const BASE = "var(--d-base)";
const MAIN = "var(--d-accent)";
const LIGHT = "var(--d-accent-2)";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

function Card({ x, y, w, h, r = 14, i = 0, children }: { x: number; y: number; w: number; h: number; r?: number; i?: number; children?: ReactNode }) {
  return (
    <g className="p-pop" style={at(i)}>
      {/* 影。ぼかしの効果は動くたびに計算し直して重いので、薄い面を2枚ずらして敷く */}
      <rect x={x - 1} y={y + 3} width={w + 2} height={h + 1} rx={r + 1} fill="var(--d-shadow)" opacity=".45" />
      <rect x={x + 3} y={y + 8} width={w - 6} height={h} rx={r} fill="var(--d-shadow)" opacity=".4" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" />
      {children}
    </g>
  );
}

function T({ x, y, size = 14, bold = false, color = INK, anchor, children }: { x: number; y: number; size?: number; bold?: boolean; color?: string; anchor?: "middle" | "end"; children: ReactNode }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} textAnchor={anchor}>
      {children}
    </text>
  );
}

function Check({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={MAIN} />
      <path d={`m${x - r * 0.42} ${y} ${r * 0.32} ${r * 0.34} ${r * 0.56} ${-r * 0.62}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Pill({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="28" rx="14" fill={INK} />
      <T x={x + w / 2} y={y + 19} size={13} bold color="#fff" anchor="middle">
        {children}
      </T>
    </g>
  );
}

const PICTURES = {
  // 予約アプリ：予約の画面と回数券
  app: (
    <>
      <g transform="translate(-24 0)">
        <Card x={62} y={42} w={226} h={330} r={24}>
        <T x={84} y={80} size={18} bold>
          予約
        </T>
        {["月", "火", "水", "木", "金"].map((d, i) => (
          <g key={d}>
            <rect x={80 + i * 39} y="98" width="33" height="50" rx="10" fill={i === 2 ? MAIN : BASE} />
            <T x={96.5 + i * 39} y={118} size={11} color={i === 2 ? "var(--d-on)" : MUTED} anchor="middle">
              {d}
            </T>
            <T x={96.5 + i * 39} y={138} size={15} bold color={i === 2 ? "var(--d-on)" : INK} anchor="middle">
              {14 + i}
            </T>
          </g>
        ))}
        {["10:00", "13:30", "18:00"].map((time, i) => (
          <g key={time}>
            <rect x="80" y={164 + i * 50} width="189" height="40" rx="10" fill={i === 1 ? "#fff" : BASE} stroke={i === 1 ? MAIN : "none"} strokeWidth="2" />
            <T x={96} y={189 + i * 50} size={15} bold>
              {time}
            </T>
            <T x={253} y={189 + i * 50} size={13} color={MUTED} anchor="end">
              {i === 1 ? "体験" : "空き"}
            </T>
          </g>
        ))}
      </Card>
      </g>
      <Card x={276} y={154} w={168} h={118} i={3}>
        <T x={294} y={184} size={13} color={MUTED}>
          回数券の残り
        </T>
        <T x={294} y={223} size={32} bold>
          5<tspan fontSize="15"> / 8回</tspan>
        </T>
        <rect x="294" y="240" width="132" height="9" rx="4.5" fill={BASE} />
        <rect className="p-left p-widen" style={at(5)} x="294" y="240" width="82" height="9" rx="4.5" fill={MAIN} />
      </Card>
    </>
  ),
  // 提案を人が承認し、台帳に残す
  approve: (
    <>
      <Card x={44} y={38} w={270} h={158}>
        <T x={66} y={70} size={13} color={MUTED}>
          実装案
        </T>
        <T x={66} y={97} size={17} bold>
          問い合わせの自動振り分け
        </T>
        <rect x="66" y="114" width="212" height="8" rx="4" fill={LINE} />
        <rect x="66" y="130" width="158" height="8" rx="4" fill={LINE} />
        <Pill x={66} y={152} w={72}>
          承認
        </Pill>
        <rect x="146" y="152" width="92" height="28" rx="14" fill={BASE} />
        <T x={192} y={171} size={13} anchor="middle">
          作り直す
        </T>
      </Card>
      <Card x={176} y={176} w={262} h={114} i={3}>
        {["タスクの整理", "週次の集計", "返信の下書き"].map((name, i) => (
          <g key={name}>
            <T x={196} y={207 + i * 32} size={14} bold={i === 0}>
              {name}
            </T>
            <Check x={414} y={202 + i * 32} r={9} />
            {i < 2 ? <path d={`M176 ${219 + i * 32}h262`} stroke={LINE} /> : null}
          </g>
        ))}
      </Card>
    </>
  ),
  // 検索順位が落ちたページを見つける
  search: (
    <>
      <Card x={44} y={46} w={332} h={222}>
        <T x={66} y={80} size={13} color={MUTED}>
          掲載順位
        </T>
        <path d="M66 112h288M66 152h288M66 192h288M66 232h288" stroke={LINE} />
        <path
          className="p-draw"
          pathLength={1}
          d="M66 134 114 122l48 12 48-18 48 40 48 48 48 14"
          fill="none"
          stroke={MAIN}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="258" cy="156" r="7" fill="#fff" stroke={MAIN} strokeWidth="4" />
      </Card>
      <Card x={236} y={176} w={206} h={106} i={5}>
        <T x={256} y={206} size={13} color={MUTED}>
          直したいページ
        </T>
        <T x={256} y={232} size={16} bold>
          タイトルの修正案
        </T>
        <T x={256} y={262} size={15} bold color="var(--d-accent-text)">
          4位から9位へ低下
        </T>
      </Card>
    </>
  ),
  // 音声が投稿文になる
  voice: (
    <>
      <Card x={40} y={64} w={232} h={128}>
        <T x={62} y={94} size={13} color={MUTED}>
          新しい音声
        </T>
        {[18, 34, 52, 26, 60, 40, 22, 48, 32, 56, 28, 16, 38, 24].map((h, i) => (
          <rect key={i} className="p-box p-grow" style={at(i / 2)} x={62 + i * 13.6} y={140 - h / 2} width="6" height={h} rx="3" fill={i < 8 ? MAIN : LIGHT} />
        ))}
      </Card>
      <Card x={206} y={142} w={234} h={142} i={4}>
        <T x={228} y={172} size={13} color={MUTED}>
          投稿の下書き
        </T>
        <T x={228} y={199} size={15} bold>
          今週の配信で話した、
        </T>
        <T x={228} y={221} size={15} bold>
          作業を減らす3つの工夫
        </T>
        <Pill x={228} y={240} w={104}>
          確認して投稿
        </Pill>
      </Card>
    </>
  ),
  // チャットに配属されたAI社員
  chat: (
    <>
      <Card x={36} y={34} w={318} h={122}>
        <rect x="56" y="56" width="38" height="38" rx="11" fill={MAIN} />
        <T x={75} y={82} size={17} bold color="#fff" anchor="middle">
          AI
        </T>
        <T x={106} y={72} size={14} bold>
          ミナト（AI社員）
        </T>
        <T x={334} y={72} size={12} color={MUTED} anchor="end">
          8:02
        </T>
        <T x={106} y={100} size={15}>
          先週分のレポートの
        </T>
        <T x={106} y={123} size={15}>
          下書きができました。
        </T>
      </Card>
      <Card x={196} y={132} w={246} h={72} i={3}>
        <circle cx="228" cy="168" r="18" fill={BASE} />
        <T x={228} y={174} size={15} bold anchor="middle">
          佐
        </T>
        <T x={258} y={163} size={14} bold>
          佐藤
        </T>
        <T x={258} y={185} size={15}>
          確認します。案Aで。
        </T>
      </Card>
      <Card x={74} y={222} w={270} h={64} i={6}>
        <Check x={104} y={254} r={13} />
        <T x={130} y={260} size={15} bold>
          担当者の確認が済みました
        </T>
      </Card>
    </>
  ),
  // フォームから台帳・チャットへ
  flow: (
    <>
      <path d="M150 160h66c40 0 34-72 74-72h40M150 160h66c40 0 34 78 74 78h40" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" />
      <path className="p-draw" pathLength={1} d="M150 160h66c40 0 34-72 74-72h40" fill="none" stroke="#fff" strokeWidth="5" />
      <path className="p-draw" pathLength={1} d="M150 160h66c40 0 34 78 74 78h40" fill="none" stroke="#fff" strokeWidth="5" />
      <Card x={34} y={62} w={150} h={196}>
        <T x={54} y={92} size={14} bold>
          お問い合わせ
        </T>
        {["会社名", "ご相談内容"].map((label, i) => (
          <g key={label}>
            <T x={54} y={118 + i * 54} size={11} color={MUTED}>
              {label}
            </T>
            <rect x="54" y={125 + i * 54} width="110" height="26" rx="7" fill={BASE} />
          </g>
        ))}
        <Pill x={54} y={218} w={62}>
          送信
        </Pill>
      </Card>
      <Card x={290} y={42} w={156} h={96} i={4}>
        <T x={308} y={70} size={14} bold>
          顧客台帳
        </T>
        <path d="M290 84h156M290 111h156M354 84v54" stroke={LINE} />
        <T x={308} y={103} size={12} color={MUTED}>
          受付
        </T>
        <T x={368} y={103} size={12}>
          1件追加
        </T>
      </Card>
      <Card x={290} y={190} w={156} h={96} i={6}>
        <T x={308} y={218} size={14} bold>
          担当へ通知
        </T>
        <T x={308} y={244} size={12} color={MUTED}>
          新しい相談が
        </T>
        <T x={308} y={263} size={12} color={MUTED}>
          届きました
        </T>
        <Check x={420} y={213} r={9} />
      </Card>
    </>
  ),
  // 業務システム：大きい画面と小さい画面
  system: (
    <>
      <Card x={36} y={44} w={340} h={222}>
        <rect x="52" y="60" width="70" height="190" rx="9" fill={BASE} />
        {["予約", "顧客", "売上"].map((label, i) => (
          <T key={label} x={68} y={88 + i * 30} size={13} bold={i === 2} color={i === 2 ? "var(--d-accent-text)" : MUTED}>
            {label}
          </T>
        ))}
        <T x={142} y={86} size={14} bold>
          今月の売上
        </T>
        <path d="M142 214h212" stroke={LINE} />
        {[42, 66, 54, 84, 72, 104].map((h, i) => (
          <rect key={i} className="p-bottom p-grow" style={at(i)} x={146 + i * 35} y={214 - h} width="21" height={h} rx="5" fill={i === 5 ? MAIN : LIGHT} />
        ))}
        <rect x="142" y="230" width="120" height="8" rx="4" fill={LINE} />
      </Card>
      <Card x={312} y={116} w={130} h={184} r={20} i={5}>
        <T x={330} y={146} size={13} bold>
          申請
        </T>
        {["交通費", "備品", "休暇"].map((label, i) => (
          <g key={label}>
            <T x={330} y={178 + i * 30} size={13}>
              {label}
            </T>
            <Check x={418} y={173 + i * 30} r={8} />
          </g>
        ))}
        <Pill x={330} y={256} w={94}>
          まとめて確認
        </Pill>
      </Card>
    </>
  ),
  // 動画制作：再生画面と、映像・音声・字幕を並べた編集画面
  video: (
    <g transform="translate(-14 0)">
      <Card x={62} y={30} w={300} h={184} r={16}>
        <rect x="74" y="42" width="276" height="140" rx="9" fill={BASE} />
        <T x={94} y={74} size={17} bold>
          AIに仕事を教える
        </T>
        {["店の名前", "書き方", "署名"].map((label, i) => (
          <g key={label}>
            <Check x={104} y={98 + i * 24} r={7} />
            <T x={120} y={103 + i * 24} size={13}>
              {label}
            </T>
          </g>
        ))}
        <circle cx="280" cy="112" r="28" fill={INK} />
        <path d="m271 98 24 14-24 14Z" fill="#fff" />
        <rect x="74" y="195" width="276" height="6" rx="3" fill={LINE} />
        <rect className="p-left p-widen" x="74" y="195" width="120" height="6" rx="3" fill={MAIN} />
      </Card>
      <Card x={118} y={188} w={328} h={112} i={4}>
        {(
          [
            ["映像", MAIN, [[0, 92], [98, 64], [168, 76]]],
            ["音声", LIGHT, [[0, 58], [64, 98], [168, 60]]],
            ["字幕", INK, [[0, 44], [50, 50], [106, 56], [168, 40]]],
          ] as const
        ).map(([label, color, clips], row) => (
          <g key={label}>
            <T x={136} y={219 + row * 30} size={12} bold color={MUTED}>
              {label}
            </T>
            {clips.map(([x, w], i) => (
              <rect key={x} className="p-left p-widen" style={at(row + i)} x={176 + x} y={206 + row * 30} width={w} height="18" rx="5" fill={color} />
            ))}
          </g>
        ))}
        <path d="M296 198v92" stroke={INK} strokeWidth="2" />
        <circle cx="296" cy="198" r="4" fill={INK} />
      </Card>
    </g>
  ),
} satisfies Record<string, ReactNode>;

// 一覧用の正方形の小さな絵（120×120）
const MINIS = {
  reel: (
    <Card x={36} y={18} w={48} h={84} r={11}>
      <circle cx="60" cy="60" r="14" fill={INK} />
      <path d="m56 53 11 7-11 7Z" fill="#fff" />
    </Card>
  ),
  carousel: (
    <>
      <rect x="54" y="32" width="46" height="56" rx="8" fill="#fff" opacity=".4" />
      <rect x="40" y="32" width="46" height="56" rx="8" fill="#fff" opacity=".6" />
      <Card x={22} y={32} w={50} h={56} r={8}>
        <path d="m22 78 16-18 12 12 8-7 14 13v2a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8Z" fill={MAIN} />
        <circle cx="58" cy="47" r="6" fill={LIGHT} />
      </Card>
    </>
  ),
  score: (
    <Card x={24} y={24} w={72} h={72} r={12}>
      <circle cx="60" cy="60" r="21" fill="none" stroke={BASE} strokeWidth="8" />
      <circle className="p-draw" pathLength={1} cx="60" cy="60" r="21" fill="none" stroke={MAIN} strokeWidth="8" strokeDasharray=".78 1" strokeLinecap="round" transform="rotate(-90 60 60)" />
    </Card>
  ),
  drill: (
    <Card x={24} y={24} w={72} h={72} r={12}>
      {[44, 28, 36].map((w, i) => (
        <g key={i}>
          <rect x="36" y={41 + i * 15} width="48" height="7" rx="3.5" fill={BASE} />
          <rect className="p-left p-widen" style={at(i)} x="36" y={41 + i * 15} width={w} height="7" rx="3.5" fill={i ? LIGHT : MAIN} />
        </g>
      ))}
    </Card>
  ),
  quiz: (
    <>
      <Card x={18} y={36} w={40} h={48} r={9}>
        <circle cx="38" cy="60" r="10" fill="none" stroke={MAIN} strokeWidth="5" />
      </Card>
      <Card x={62} y={36} w={40} h={48} r={9} i={2}>
        <path d="m74 52 16 16m0-16L74 68" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </Card>
    </>
  ),
  video: (
    <Card x={18} y={30} w={84} h={60} r={10}>
      <circle cx="60" cy="55" r="13" fill={INK} />
      <path d="m56 48 11 7-11 7Z" fill="#fff" />
      <rect className="p-left p-widen" x="30" y="77" width="44" height="5" rx="2.5" fill={MAIN} />
    </Card>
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
