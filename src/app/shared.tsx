import { achievements, skills, profile } from "../content";
export function Ledger({ compact = false }: { compact?: boolean }) {
  return (
    <section id="recognition">
      <h2>Recognition</h2>
      {achievements.map(([year, event, result, context]) => (
        <div className="entry" key={event}>
          <small>{year}</small>
          <strong>{event}</strong>
          <span>{result}</span>
          {!compact && <div>{context}</div>}
        </div>
      ))}
    </section>
  );
}
export function Toolkit() {
  return (
    <dl>
      {Object.entries(skills).map(([name, list]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{list}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Social() {
  return (
    <>
      <a href={profile.github}>GitHub ↗</a>
      <a href={profile.linkedin}>LinkedIn ↗</a>
    </>
  );
}
export function Email() {
  return <a href={"mailto:" + profile.email}>{profile.email}</a>;
}
