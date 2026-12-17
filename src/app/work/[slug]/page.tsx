import Link from "../../navigation";
import { notFound } from "next/navigation";
import { projects } from "../../../content";
import Diagram from "../../diagram";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function lookup({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return { title: p.title, description: p.summary };
}
export default async function Study(props: Props) {
  const p = await lookup(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div className="study">
      <Link href="/#work">← Selected work</Link>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <small>
        {[p.stack, p.extra]
          .filter(Boolean)
          .join(" · ")
          .replaceAll(" / ", " · ")}
      </small>
      {p.demo && (
        <div className="actions">
          <a href={p.demo}>Live demo ↗</a>
        </div>
      )}
      <Diagram {...p} />
      <h2>Problem</h2>
      <p>{p.problem}</p>
      <h2>System overview</h2>
      <p>{p.overview}</p>
      <h2>Implementation highlights</h2>
      <ul>
        {p.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <h2>Next investigation</h2>
      <p>Proposed experiment — {p.proposal}</p>
      <Link href={"/work/" + next.slug}>Next project · {next.title} →</Link>
    </div>
  );
}
