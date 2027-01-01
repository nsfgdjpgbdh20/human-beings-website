/** ボタンの右端の矢印と、ホバーで一周して描かれる枠線。親に d-sweep を付けて使う（ヘッダーと冒頭） */
export function SweepFace() {
  return (
    <>
      <span className="d-sweep__dot">
        <SlideArrow />
      </span>
      <svg className="d-sweep__line" aria-hidden="true">
        <rect width="100%" height="100%" pathLength={1} />
      </svg>
    </>
  );
}

/** 丸の中で右へ抜け、左から入り直す矢印。動くきっかけ（親のホバーなど）は design.css で決める */
export function SlideArrow() {
  const arrow = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
  return (
    <span className="d-slide" aria-hidden="true">
      {arrow}
      {arrow}
    </span>
  );
}
