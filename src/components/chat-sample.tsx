import type { ReactNode } from "react";

// チャットでAI社員が報告し、人が判断する様子の表示例。名前・数値は架空
export function ChatSample() {
  return (
    <figure className="d-chat">
      <div className="d-chat__bar">
        <span># マーケ-週次</span>
        <span>表示例</span>
      </div>
      <div className="d-chat__body">
        <Message name="ミナト（AI社員）" time="8:02">
          <p>おはようございます。先週分の広告レポートの下書きを、いつものシートに置きました。</p>
          <ul className="d-list" style={{ marginBlock: "0.5rem" }}>
            <li>問い合わせは前の週より3件増えています</li>
            <li>SNS広告の1件あたりの費用が上がっています</li>
          </ul>
          <p>配分を変える案を2つ用意しました。どちらで進めるか確認をお願いします。</p>
        </Message>
        <Message name="佐藤" time="9:15" human>
          <p>ありがとう。案Aで進めてください。</p>
        </Message>
        <Message name="ミナト（AI社員）" time="9:16">
          <p>承知しました。変更内容を貼ります。「OK」をいただいてから反映します。</p>
        </Message>
      </div>
      <figcaption className="d-small" style={{ padding: "0 1.4rem 1.3rem" }}>
        名前・数値は架空の例です。実際の画面とは異なります。
      </figcaption>
    </figure>
  );
}

function Message({ name, time, human = false, children }: { name: string; time: string; human?: boolean; children: ReactNode }) {
  return (
    <div className="d-chat__msg">
      <span aria-hidden className={`d-chat__face ${human ? "d-chat__face--human" : ""}`}>
        {name[0]}
      </span>
      <div>
        <p>
          <strong style={{ fontWeight: 900 }}>{name}</strong> <span className="d-small">{time}</span>
        </p>
        {children}
      </div>
    </div>
  );
}
