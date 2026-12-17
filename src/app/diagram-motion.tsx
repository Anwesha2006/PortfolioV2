"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export default function DiagramMotion({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const figure = useRef<HTMLElement>(null);
  const [enabled, setEnabled] = useState(false);
  function play() {
    const panel = figure.current;
    if (!panel) return;
    panel.classList.add("tracing");
    for (const animation of panel.getAnimations({ subtree: true })) {
      if (animation instanceof CSSAnimation) {
        animation.currentTime = 0;
        animation.play();
      }
    }
  }
  useEffect(() => {
    const panel = figure.current!;
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5 && preference.matches) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    function update() {
      setEnabled(preference.matches);
      observer.disconnect();
      panel.classList.remove("tracing");
      if (preference.matches) observer.observe(panel);
    }
    update();
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);
  return (
    <figure ref={figure} className={"diagram " + slug}>
      {children}
      {enabled && (
        <button
          className="replay"
          onClick={play}
          aria-label={"Replay diagram animation for " + slug}
        >
          ↻ Replay
        </button>
      )}
    </figure>
  );
}
