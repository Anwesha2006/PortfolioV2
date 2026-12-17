import PointerGlow from "./pointer-glow";
import Link from "next/link";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";
export const metadata = {
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  title: {
    default: "LATENT / Anwesha Baidya",
    template: "%s / Anwesha Baidya",
  },
  description:
    "Anwesha Baidya · Applied AI, conversational agents and LLM security · B.Tech CSE, Kolkata, 2028.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <Link href="/">
            ANWESHA <span>/</span> BAIDYA
          </Link>
          <nav>
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <Link className="outline" href="/resume">
            Resume ↗
          </Link>
        </header>
        <main id="main">{children}</main>
        <PointerGlow />
      </body>
    </html>
  );
}
