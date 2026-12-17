import DiagramMotion from "./diagram-motion";
import type { Project } from "../content";
export default function Diagram({ slug }: Project) {
  return (
    <DiagramMotion slug={slug}>
      {slug === "promptshield" ? (
        <>
          <div className="flow">
            App <b>→</b>
            <div className="node">
              Reverse proxy
              <small>
                Injection detection
                <br />
                Masking / tokenization
              </small>
            </div>
            <b>→</b> LLM
          </div>
          <div className="branch">
            Chrome extension + dashboard
            <small>Monitoring / policy management</small>
          </div>
        </>
      ) : slug === "mindpulse" ? (
        <>
          <div className="flow">
            <div>
              Check-in<small>Conversation</small>
            </div>
            <b>→</b>Backend<b>→</b>
          </div>
          <div className="flow">
            <div className="node">
              Groq extraction
              <small>Mood / themes / potential risk indicators</small>
            </div>
            <b>→</b>Mood logs
            <br />
            &amp; trends
          </div>
        </>
      ) : (
        <>
          <div className="flow">
            Client + freelancer<b>→</b>React + Freighter
          </div>
          <div className="contract">
            ◇　Soroban contract
            <small>Milestone payments / Stellar Testnet</small>
          </div>
        </>
      )}
      <figcaption>
        Conceptual diagram
        {slug === "promptshield" ? " · dashed link is illustrative" : ""}
      </figcaption>
    </DiagramMotion>
  );
}
