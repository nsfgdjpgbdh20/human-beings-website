"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
};

type Pulse = {
  from: number;
  to: number;
  t: number;
  speed: number;
};

// マウスに反応して配線がつながり、信号パルスが走るCanvasネットワーク背景
export function HeroNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];
    let pulses: Pulse[] = [];

    const setup = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 24 : 48;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: ((idx * 137.5) % width) + (Math.random() - 0.5) * 80,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
      }));
      pulses = [];
    };

    setup();

    const onResize = () => setup();
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const linkDist = width < 768 ? 120 : 165;
      const mouseDist = 210;

      // ノード移動とマウス引力
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          n.phase += 0.025;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < mouseDist) {
              const force = ((mouseDist - d) / mouseDist) * 0.025;
              n.x += (dx / d) * force * 18;
              n.y += (dy / d) * force * 18;
            }
          }
        }
      }

      // ノード間の接続線
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.24;
            ctx.strokeStyle = `rgba(0, 109, 150, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // たまに信号パルスを発生させる
            if (!prefersReduced && pulses.length < 14 && Math.random() < 0.0018) {
              pulses.push({ from: i, to: j, t: 0, speed: 0.015 + Math.random() * 0.015 });
            }
          }
        }

        // マウスとのライブ接続線
        if (pointer.active) {
          const md = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (md < mouseDist) {
            const alpha = (1 - md / mouseDist) * 0.42;
            ctx.strokeStyle = `rgba(0, 109, 150, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // 信号パルス描画
      if (!prefersReduced) {
        const nextPulses: Pulse[] = [];
        for (const p of pulses) {
          p.t += p.speed;
          if (p.t >= 1) continue;
          const a = nodes[p.from];
          const b = nodes[p.to];
          if (!a || !b) continue;
          const px = a.x + (b.x - a.x) * p.t;
          const py = a.y + (b.y - a.y) * p.t;

          ctx.fillStyle = "rgba(0, 155, 210, 0.85)";
          ctx.beginPath();
          ctx.arc(px, py, 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(0, 155, 210, 0.18)";
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fill();

          nextPulses.push(p);
        }
        pulses = nextPulses;
      }

      // ノード点描画
      for (const n of nodes) {
        const glow = 0.25 + (Math.sin(n.phase) + 1) * 0.2;
        ctx.fillStyle = `rgba(15, 20, 25, ${glow.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // マウス位置の繊細なリング
      if (pointer.active && !prefersReduced) {
        ctx.strokeStyle = "rgba(0, 109, 150, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
