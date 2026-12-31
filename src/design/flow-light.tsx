"use client";

import { useEffect, useRef } from "react";

const SAMPLES = 90;
const FRAME_MS = 15; // 120Hzの画面でも毎秒60コマまでにする

type Point = readonly [number, number];

/** 線の上の位置を等間隔の点にしておき、毎コマの計算を軽くする */
function sample(path: SVGPathElement, sx: number, sy: number): Point[] {
  const total = path.getTotalLength();
  return Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const p = path.getPointAtLength((total * i) / SAMPLES);
    return [p.x * sx, p.y * sy] as const;
  });
}

function curve(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return sample(path, 1, 1);
}

/** 尾を引く光を1つ描く。head・tail は線の上の位置（0〜1） */
function drawLight(ctx: CanvasRenderingContext2D, points: Point[], tail: number, head: number, width: number, core: string, glow: string, alpha: number) {
  const from = Math.max(0, tail) * SAMPLES;
  const to = Math.min(1, head) * SAMPLES;
  if (to <= from) return;
  const at = (n: number): Point => {
    const i = Math.min(SAMPLES - 1, Math.floor(n));
    const f = n - i;
    return [points[i][0] + (points[i + 1][0] - points[i][0]) * f, points[i][1] + (points[i + 1][1] - points[i][1]) * f];
  };
  const trace = (a: number) => {
    ctx.beginPath();
    ctx.moveTo(...at(a));
    for (let i = Math.floor(a) + 1; i < to; i++) ctx.lineTo(...points[i]);
    ctx.lineTo(...at(to));
  };
  // 先端に近い区間ほど何度も重ねて、尾を自然に薄くする。にじみは太い半透明の線で作る
  for (let k = 0; k < 4; k++) {
    trace(from + ((to - from) * k) / 4);
    ctx.strokeStyle = glow;
    for (const spread of [6, 4, 2.4]) {
      ctx.globalAlpha = alpha * 0.055;
      ctx.lineWidth = width * spread;
      ctx.stroke();
    }
    ctx.globalAlpha = alpha * (0.25 + k * 0.15);
    ctx.strokeStyle = core;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  if (head < 1) {
    const [x, y] = at(to);
    for (const [r, a, color] of [[width * 4, 0.12, glow], [width * 2.6, 0.2, glow], [width * 1.25, 1, core]] as const) {
      ctx.globalAlpha = alpha * a;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/**
 * 線の上を流れる光。SVGの線を毎コマ塗り直すと冒頭全体が重くなるので、光だけを1枚のcanvasに描く。
 * current が変わると、その作業名から業務画面まで太い光が走る。
 */
export function FlowLight({ running, current, sendMs }: { running: boolean; current: number; sendMs: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const sent = useRef({ current, at: 0 });

  useEffect(() => {
    sent.current = { current, at: performance.now() };
  }, [current]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !running) return;
    const style = getComputedStyle(canvas);
    const core = style.getPropertyValue("--d-on-pulse").trim();
    const glow = style.getPropertyValue("--d-on-glow").trim();
    const root = canvas.parentElement!;
    let lines: Point[][] = [];
    let links: Point[][] = [];
    let thin = 1; // 狭い画面では線を細くして、密集して見えないようにする
    let width = 0;
    let height = 0;

    const measure = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = box.width;
      height = box.height;
      thin = Math.min(1, Math.max(0.65, width / 900));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // 画面幅ごとに線の絵が違うので、いま表示されているものに合わせる
      const svg = [...root.querySelectorAll<SVGSVGElement>(".d-flow__lines")].find((el) => getComputedStyle(el).display !== "none");
      const view = svg?.viewBox.baseVal;
      lines = svg && view ? [...svg.querySelectorAll("path")].map((path) => sample(path, width / view.width, height / view.height)) : [];
      // 作業名の端から業務画面の端までを結ぶ線
      const win = root.querySelector(".d-window__card")!.getBoundingClientRect();
      links = [...root.querySelectorAll(".d-flow__raws li")].map((li) => {
        const r = li.getBoundingClientRect();
        if (win.left > r.right) {
          const [x, y] = [r.right - box.left, r.top + r.height / 2 - box.top];
          const [ex, ey] = [win.left - box.left, win.top + win.height * 0.42 - box.top];
          return curve(`M${x} ${y} C ${x + (ex - x) * 0.55} ${y}, ${x + (ex - x) * 0.45} ${ey}, ${ex} ${ey}`);
        }
        const [x, y] = [r.left + r.width / 2 - box.left, r.bottom - box.top];
        const [ex, ey] = [win.left + win.width / 2 - box.left, win.top - box.top];
        return curve(`M${x} ${y} C ${x} ${y + (ey - y) * 0.6}, ${ex} ${y + (ey - y) * 0.4}, ${ex} ${ey}`);
      });
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(canvas);

    let raf = 0;
    let last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < FRAME_MS) return;
      last = now;
      ctx.clearRect(0, 0, width, height);
      lines.forEach((points, i) => {
        // 速さと出発をずらして、ばらばらに流れるように見せる
        const p = ((now / (4200 + ((i * 7) % 5) * 520) + i * 0.381) % 1) * 1.2;
        drawLight(ctx, points, p - 0.17, p, (i % 3 ? 2 : 2.8) * thin, core, glow, Math.min(1, p * 5));
      });
      const link = links[sent.current.current];
      if (link) {
        const p = Math.min(1, (now - sent.current.at) / sendMs);
        const head = 1 - (1 - p) ** 2;
        drawLight(ctx, link, 0, head, 3.5 * thin, core, glow, 1);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
    };
  }, [running, sendMs]);

  return <canvas ref={ref} className="d-flow__light" />;
}
