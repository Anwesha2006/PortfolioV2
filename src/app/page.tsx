import Copy from "./copy";
import Diagram from "./diagram";
import Link from "./navigation";
import { profile, projects } from "../content";
import { Ledger, Toolkit, Social, Email } from "./shared";
import Signal from "./signal";
export default function Home() {
  return (
    <>
      <section className="hero grid">
        <div>
          <h1>Anwesha Baidya</h1>
          <p className="role">AI engineering &amp; LLM security</p>
          <p>
            I build conversational agents and tools to protect sensitive data in
            AI applications. I’m a Computer Science student in Kolkata,
            graduating in May 2028.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore my work ↓
            </a>
            <Social />
          </div>
        </div>
        <Signal />
      </section>
      <section id="work" tabIndex={-1}>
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
              <small>{p.stack.replaceAll(" / ", " · ")}</small>
              <div className="actions">
                <Link href={"/work/" + p.slug}>Read case study →</Link>
                {p.demo && <a href={p.demo}>Live demo ↗</a>}
              </div>
            </div>
            <Diagram {...p} />
          </article>
        ))}
      </section>
      <Ledger compact />
      <section id="about" tabIndex={-1} className="grid">
        <div>
          <h2>Education</h2>
          <strong>Narula Institute of Technology</strong>
          <p>
            B.Tech in Computer Science &amp; Engineering
            <br />
            Kolkata · Expected May 2028
          </p>
          <p>Coursework includes {profile.courses}.</p>
        </div>
        <div>
          <h2>Technical skills</h2>
          <Toolkit />
        </div>
      </section>
      <footer id="contact" tabIndex={-1}>
        <h2>Contact</h2>
        <p>
          I’m looking for an AI/ML internship. Get in touch to discuss a role or
          project.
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
