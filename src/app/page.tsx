import Copy from "./copy";
import Diagram from "./diagram";
import Link from "next/link";
import { profile, projects } from "../content";
import { Ledger, Toolkit, Social, Email } from "./shared";
import Signal from "./signal";
export default function Home() {
  return (
    <>
      <section className="hero grid">
        <div>
          <small>ANWESHA BAIDYA / COMPUTER SCIENCE</small>
          <h1>
            <b>
              Building intelligence<span>.</span>
            </b>

            <em>
              Engineering trust<span>.</span>
            </em>
          </h1>
          <p>
            I build AI applications and the guardrails around them. I&apos;m a
            Computer Science student at Narula Institute of Technology, Kolkata,
            graduating in 2028.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore my work　↓
            </a>
            <Link href="/resume">View résumé ↗</Link>
          </div>
          <small>Kolkata, India · B.Tech CSE · May 2028</small>
        </div>
        <Signal />
      </section>
      <section id="work">
        <h2>Selected work</h2>
        {projects.map((p, i) => (
          <article key={p.slug} className="grid">
            <div>
              <small>
                0{i + 1} /{" "}
                {["LLM SECURITY", "CONVERSATIONAL AI", "SMART CONTRACTS"][i]}
              </small>
              <h3>
                <Link href={"/work/" + p.slug}>{p.title}</Link>
              </h3>
              <p>{p.summary}</p>
              <small>{p.stack}</small>
              <div className="actions">
                <Link href={"/work/" + p.slug}>Read case study →</Link>
                {p.demo && <a href={p.demo}>Live demo ↗</a>}
              </div>
            </div>
            <Diagram {...p} />
          </article>
        ))}
      </section>
      <Ledger />
      <section id="about" className="grid">
        <div>
          <h2>About</h2>
          <p>
            I&apos;m Anwesha, a B.Tech Computer Science &amp; Engineering
            student at Narula Institute of Technology in Kolkata. My projects
            span LLM security, conversational agents and decentralized
            applications. I&apos;m interested in building useful AI systems and
            understanding how to make them more reliable.
          </p>
          <strong>Expected graduation · May 2028</strong>
          <p>Coursework includes {profile.courses}.</p>
        </div>
        <div>
          <h2>Technical toolkit</h2>
          <Toolkit />
        </div>
      </section>
      <footer id="contact">
        <h2>Let&apos;s build something useful.</h2>
        <p>
          Open to conversations about AI/ML internships and engineering
          projects.
        </p>
        <div className="actions">
          <Email />
          <Copy />
        </div>
        <div className="actions">
          <Social />
          <Link href="/resume">Resume ↗</Link>
        </div>
        <div className="end">
          Anwesha Baidya<a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
