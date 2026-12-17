"use client";
import { useEffect, useRef } from "react";
export default function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const light = ref.current!;
    const motion = matchMedia(
      "(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)",
    );
    let timer: number;
    function hide() {
      clearTimeout(timer);
      light.classList.remove("moving");
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return hide();
      light.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;
      light.classList.add("moving");
      clearTimeout(timer);
      timer = window.setTimeout(hide, 140);
    }
    function sync() {
      hide();
      window.removeEventListener("pointermove", move);
      if (motion.matches) window.addEventListener("pointermove", move);
    }
    sync();
    motion.addEventListener("change", sync);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      motion.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);
  return <div ref={ref} className="pointer-glow" aria-hidden="true" />;
}
