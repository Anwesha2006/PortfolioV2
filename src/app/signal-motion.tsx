"use client";
import { useEffect, useRef, useState } from "react";

// Match the static illustration's seed and distribution.
function makePoints() {
  let seed = 117;
  function sample() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  return Array.from({ length: 480 }, () => ({
    start: sample(),
    offset: sample() - 0.5,
    radius: sample() ** 4 * 2.3 + 0.55,
    alpha: sample() * 0.8 + 0.2,
  }));
}
const points = makePoints();
function draw(ctx: CanvasRenderingContext2D, phase: number) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 500, 390);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#555760";
  for (let x = 1; x < 500; x += 25)
    for (let y = 1; y < 390; y += 25) ctx.fillRect(x, y, 1.4, 1.4);
  ctx.fillStyle = "#93949d";
  for (const x of [26, 251, 476])
    for (const y of [26, 351]) {
      ctx.fillRect(x - 5, y, 10, 1);
      ctx.fillRect(x, y - 5, 1, 10);
    }
  for (let i = 0; i < 52; i++) {
    const t = i / 51;
    const wave = phase * 1.35 - 4 * t;
    const x = 260 + 80 * t + 16 * Math.sin(wave);
    const y = 151 + 92 * t + 16 * Math.sin(wave + 0.9);
    const bx = 180 + 12 * Math.cos(wave),
      by = 438 - 248 * t + 15 * Math.sin(wave);
    ctx.beginPath();
    ctx.moveTo(35 + 95 * t, 225 + 90 * t + 15 * Math.sin(wave - 1));
    ctx.bezierCurveTo(150, 55 + 400 * t + 38 * Math.cos(wave), bx, by, x, y);
    ctx.bezierCurveTo(
      2 * x - bx,
      2 * y - by,
      400,
      115 + 275 * t + 30 * Math.sin(wave + 2),
      485,
      172 + 37 * t + 12 * Math.cos(wave),
    );
    ctx.globalAlpha = 0.35 + 0.6 * Math.sin(t * 3);
    ctx.strokeStyle = i === 14 ? "#fff" : "#b8a9fa";
    ctx.lineWidth = i === 14 ? 2 : 0.9;
    ctx.stroke();
  }
  points.forEach(({ start, offset, radius, alpha }, i) => {
    const t = (start + phase * (0.024 + 0.009 * radius)) % 1;
    ctx.globalAlpha = alpha * Math.min(1, t * 15, (1 - t) * 15);
    ctx.fillStyle = i % 4 ? "#b8a9fa" : "white";
    ctx.beginPath();
    ctx.arc(
      10 + t * 465,
      196 + 55 * Math.sin(6 * t + phase * 0.45) + offset * (285 - 245 * t),
      radius,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  });
}

export default function SignalMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || !el.parentElement) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let visible = false,
      frame = 0,
      last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      if (last) phase.current += Math.min(now - last, 66) / 1000;
      draw(ctx, phase.current);
      last = now;
    };
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!motion.matches) {
        setReady(false);
        return;
      }
      if (visible && !document.hidden) {
        draw(ctx!, phase.current);
        setReady(true);
        if (!paused) frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el.parentElement);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);
  return (
    <>
      <canvas
        ref={canvas}
        width={1000}
        height={780}
        aria-hidden="true"
        hidden={!ready}
      />
      {ready && (
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Play signal" : "Pause signal"}
        </button>
      )}
    </>
  );
}
