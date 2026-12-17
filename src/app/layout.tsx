import Link, { ScrollManager } from "./navigation";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";
export const metadata = {
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  title: {
    default: "Anwesha Baidya · AI Engineering",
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
          <Link href="/">Anwesha Baidya</Link>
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
        <ScrollManager />
      </body>
    </html>
  );
}
