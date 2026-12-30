import type { Session } from "@/data/sessions";

export default function SessionCard({ session }: { session: Session }) {
  return (
    <section className="session-card" id={`session-${session.number}`} aria-labelledby={`session-title-${session.number}`}>
      <div className="session-marker" aria-hidden="true">
        <span>SESSION</span>
        <strong>{session.number}</strong>
      </div>
      <div className="session-content">
        <div className="session-heading-row">
          <div>
            <p className="eyebrow">FIELD SESSION {session.number}</p>
            <h3 id={`session-title-${session.number}`}>{session.title}</h3>
          </div>
          <a className="anchor-link" href={`#session-${session.number}`} aria-label={`Link to session ${session.number}: ${session.title}`}>#</a>
        </div>
        <div className="session-purpose">
          <span className="label">Purpose</span>
          <p>{session.purpose}</p>
        </div>
        <div className="session-roles">
          <span className="label">Roles in this session</span>
          <p>{session.roles}</p>
        </div>
        <div className="session-steps">
          <span className="label">What happens, step by step</span>
          <ol>
            {session.steps.map((step, index) => (
              <li key={`${session.number}-${index}`}>
                <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="deliverable">
          <span className="deliverable-mark" aria-hidden="true">✓</span>
          <div>
            <span className="label">Session output</span>
            <p>{session.deliverable}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
