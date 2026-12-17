import { projects, profile } from "../../content";
import { Ledger, Toolkit, Social, Email } from "../shared";
export const metadata = { title: "Résumé" };
export default function Resume() {
  return (
    <div className="resume">
      <h1>Anwesha Baidya</h1>
      <div className="actions">
        <Email />
        <Social />
      </div>
      <h2>Education</h2>
      {profile.education}
      <p>{profile.courses}</p>
      <h2>Projects</h2>
      {projects.map((p) => (
        <div key={p.slug}>
          <h3>{p.title}</h3>
          <small>{p.stack.replaceAll(" / ", " · ")}</small>
          <p>
            {p.summary} {p.facts.join(" ")}
          </p>
        </div>
      ))}
      <Ledger />
      <h2>Technical skills</h2>
      <Toolkit />
    </div>
  );
}
