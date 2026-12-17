"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

// Only explicit link navigation should move the viewport. Leave history
// restoration, direct loads, wheel and touch input to the browser.
let destination: URL | null = null;

function arrive() {
  const url = destination;
  if (!url || url.pathname !== location.pathname) return;
  destination = null;
  const target = document.getElementById(url.hash.slice(1) || "top");
  if (!target) return;
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
  if (url.hash) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior });
  } else {
    window.scrollTo({ top: 0, behavior });
  }
}

export function ScrollManager() {
  const path = usePathname();
  const previous = useRef(path);
  useEffect(() => {
    if (previous.current !== path) {
      previous.current = path;
      arrive();
    }
  }, [path]);
  useEffect(() => {
    function clear() {
      destination = null;
    }
    window.addEventListener("popstate", clear);
    return () => window.removeEventListener("popstate", clear);
  }, []);
  return null;
}

export default function PortfolioLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={className}
      scroll={false}
      onNavigate={() => {
        destination = new URL(href, location.href);
        if (destination.pathname === location.pathname)
          requestAnimationFrame(arrive);
      }}
    >
      {children}
    </Link>
  );
}
