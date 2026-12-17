"use client";
import { useEffect, useRef, useState } from "react";

function particles() {
  let seed = 117;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  return Array.from({ length: 480 }, () => ({
    position: random(),
    offset: random() - 0.5,
    radius: random() ** 4 * 2.3 + 0.55,
    alpha: random() * 0.8 + 0.2,
  }));
}
const dots = particles();
export default function Field() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    let painted = false,
      visible = false,
      frame = 0,
      last = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    function move(e: PointerEvent) {
      if (!fine.matches || e.pointerType === "touch") return;
      const bounds = el!.getBoundingClientRect();
      tx = 32 * ((e.clientX - bounds.left) / bounds.width - 0.5);
      ty = 36 * ((e.clientY - bounds.top) / bounds.height - 0.5);
    }
    function reset() {
      tx = ty = 0;
    }
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 30) return;
      const dt = last ? Math.min(60, now - last) : 0;
      last = now;
      const phase = (time.current += dt * 0.001);
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 500, 390);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#555760";
      for (let i = 1; i < 500; i += 25)
        for (let j = 1; j < 390; j += 25) ctx.fillRect(i, j, 1.4, 1.4);
      ctx.fillStyle = "#93949d";
      for (const i of [26, 251, 476])
        for (const j of [26, 351]) {
          ctx.fillRect(i - 5, j, 10, 1);
          ctx.fillRect(i, j - 5, 1, 10);
        }
      for (let i = 0; i < 52; i++) {
        const t = i / 51;
        const wave = phase * 1.45 - t * 4;
        const cx = 260 + 80 * t + 17 * Math.sin(wave) + x;
        const cy = 151 + 92 * t + 18 * Math.sin(wave + 0.9) + y;
        const bx = 180 + 12 * Math.cos(wave),
          by = 438 - 248 * t + 15 * Math.sin(wave);
        ctx.beginPath();
        ctx.moveTo(35 + 95 * t, 225 + 90 * t + 15 * Math.sin(wave - 1));
        ctx.bezierCurveTo(
          150 + x,
          55 + 400 * t + 38 * Math.cos(wave),
          bx,
          by,
          cx,
          cy,
        );
        ctx.bezierCurveTo(
          2 * cx - bx,
          2 * cy - by,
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
      dots.forEach(({ position, offset, radius, alpha }, i) => {
        const t = (position + phase * (0.024 + 0.009 * radius)) % 1;
        ctx.globalAlpha = alpha * Math.min(1, t * 15, (1 - t) * 15);
        ctx.fillStyle = i % 4 ? "#b8a9fa" : "white";
        ctx.beginPath();
        ctx.arc(
          10 + t * 465 + x * 0.5,
          196 +
            55 * Math.sin(6 * t + phase * 0.45) +
            offset * (285 - 245 * t) +
            y * 0.6,
          radius,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      });
      if (!painted) {
        painted = true;
        setReady(true);
      }
    };
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      el!.removeEventListener("pointermove", move);
      if (!motion.matches) {
        painted = false;
        setReady(false);
        setPaused(false);
      }
      if (!paused && motion.matches && visible && !document.hidden) {
        el!.addEventListener("pointermove", move);
        frame = requestAnimationFrame(draw);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el.parentElement!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    el.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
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
