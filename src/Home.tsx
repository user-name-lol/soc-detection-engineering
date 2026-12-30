import { useEffect, useState } from "react";
import SessionCard from "@/components/SessionCard";
import { sessions } from "@/data/sessions";

const toc = [
  { id: "overview", label: "How to use this guide", number: "00" },
  { id: "roles", label: "Team roles", number: "01" },
  { id: "lab-rules", label: "Lab rules", number: "02" },
  ...sessions.map((session) => ({
    id: `session-${session.number}`,
    label: session.title,
    number: session.number,
  })),
  { id: "definition-of-done", label: "Definition of done", number: "09" },
  { id: "references", label: "References", number: "10" },
];

const roles = [
  {
    number: "R1",
    title: "Instructor / facilitator",
    text: "Sets the objective and lab scope, explains concepts, approves exercises, checks understanding, and pauses work if safety or scope is unclear.",
  },
  {
    number: "R2",
    title: "Detection analysts",
    text: "Extract behaviors from intelligence, map TTPs, write hypotheses and rules, review evidence, and document assumptions and tuning decisions.",
  },
  {
    number: "R3",
    title: "Lab / telemetry operator",
    text: "Maintains the isolated Windows VM and SIEM, verifies Sysmon and event collection, captures snapshots, monitors tests, and restores the lab.",
  },
  {
    number: "R4",
    title: "Rule reviewer / blue-team lead",
    text: "Checks that logic matches the hypothesis, required fields exist, exclusions are narrow, and tests show both expected detections and limitations.",
  },
];

const flow = ["CTI report", "ATT&CK behavior", "Required telemetry", "Sigma rule", "Lab test", "Tune & ship"];

export default function Home() {
  const [activeId, setActiveId] = useState("overview");
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const sections = toc
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-15% 0px -72% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      setReadingProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="site-root" id="top">
      <div
        className="reading-progress"
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readingProgress * 100)}
      >
        <span style={{ transform: `scaleX(${readingProgress})` }} />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="SOC Field Notes, back to top">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" role="presentation">
              <path d="M20 3.5 33 9v9.8c0 8.1-5.3 14.5-13 18-7.7-3.5-13-9.9-13-18V9l13-5.5Z" />
              <path d="m13.2 20.2 4.4 4.4 9.2-9.8" />
            </svg>
          </span>
          <span className="brand-copy"><strong>SOC FIELD NOTES</strong><small>Detection engineering guide</small></span>
        </a>
        <div className="header-tools">
          <span className="header-edition"><span className="status-dot" /> TRAINING PLAYBOOK</span>
          <a className="source-link" href="https://github.com/user-name-lol/soc-detection-engineering" target="_blank" rel="noreferrer">
            View repository <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero wrap" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>BLUE TEAM</span><span className="eyebrow-separator">/</span><span>FIELD GUIDE 01</span></p>
            <h1 id="page-title">From threat intelligence<br className="desktop-break" /> to a tested detection.</h1>
            <p className="hero-deck">An eight-session SOC playbook for turning reported adversary behavior into evidence-backed, tested, and maintainable detections.</p>
            <div className="hero-meta">
              <span><strong>08</strong> sessions</span>
              <span><strong>04</strong> rotating roles</span>
              <span><strong>01</strong> capstone</span>
            </div>
          </div>
          <div className="hero-note" aria-label="Guide focus">
            <div className="hero-note-top"><span className="note-kicker">THE OPERATING IDEA</span><span className="note-index">SOC / 001</span></div>
            <p>Every rule starts with a behavior, depends on telemetry, and earns trust through testing.</p>
            <div className="hero-note-bottom"><span className="note-line" /><span>READ · TEST · REVIEW</span></div>
          </div>
          <div className="hero-bottomline"><span>SESSION GUIDE</span><span>CTI → ATT&CK → TELEMETRY → DETECTION</span></div>
        </section>

        <div className="wrap article-layout">
          <aside className="toc-sidebar" aria-label="Article navigation">
            <nav className="toc-nav">
              <p className="toc-heading">CONTENTS <span>10 sections</span></p>
              <a className={`toc-link toc-intro ${activeId === "overview" ? "active" : ""}`} href="#overview" aria-current={activeId === "overview" ? "location" : undefined}>
                <span className="toc-number">00</span><span>How to use this guide</span>
              </a>
              <a className={`toc-link toc-intro ${activeId === "roles" ? "active" : ""}`} href="#roles" aria-current={activeId === "roles" ? "location" : undefined}>
                <span className="toc-number">01</span><span>Team roles</span>
              </a>
              <a className={`toc-link toc-intro ${activeId === "lab-rules" ? "active" : ""}`} href="#lab-rules" aria-current={activeId === "lab-rules" ? "location" : undefined}>
                <span className="toc-number">02</span><span>Lab rules</span>
              </a>
              <div className="toc-divider"><span>SESSION PLAN</span><span>8</span></div>
              {sessions.map((session) => {
                const id = `session-${session.number}`;
                return (
                  <a className={`toc-link ${activeId === id ? "active" : ""}`} href={`#${id}`} key={id} aria-current={activeId === id ? "location" : undefined}>
                    <span className="toc-number">{session.number}</span><span>{session.title}</span>
                  </a>
                );
              })}
              <div className="toc-divider toc-divider-last"><span>WRAP-UP</span><span>02</span></div>
              <a className={`toc-link toc-intro ${activeId === "definition-of-done" ? "active" : ""}`} href="#definition-of-done" aria-current={activeId === "definition-of-done" ? "location" : undefined}>
                <span className="toc-number">09</span><span>Definition of done</span>
              </a>
              <a className={`toc-link toc-intro ${activeId === "references" ? "active" : ""}`} href="#references" aria-current={activeId === "references" ? "location" : undefined}>
                <span className="toc-number">10</span><span>References</span>
              </a>
              <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </nav>
          </aside>

          <article className="article-content">
            <details className="mobile-toc">
              <summary><span>On this page</span><span className="mobile-toc-count">10 sections</span></summary>
              <nav aria-label="Mobile article navigation">
                {toc.map((item) => (
                  <a href={`#${item.id}`} key={item.id}>
                    <span className="toc-number">{item.number}</span><span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </details>

            <section className="article-intro" id="overview">
              <div className="section-kicker"><span className="kicker-line" /> FIELD GUIDE / 01</div>
              <p className="intro-lede">A detection is a claim about observable behavior. This workshop gives the team a repeatable way to turn intelligence into a rule, prove what the rule sees, and record where it can fail.</p>
              <p>Use the sessions in order. Each one leaves an artifact for the next: a behavior map becomes a telemetry plan; the telemetry plan supports a Sigma rule; the rule is tested, tuned, and reviewed as code.</p>
              <div className="article-callout">
                <span className="callout-mark" aria-hidden="true">i</span>
                <p><strong>Working method</strong><br />One approved lab, one documented hypothesis, and one reviewable output at a time.</p>
              </div>
            </section>

            <section className="process-section" aria-labelledby="process-title">
              <div className="section-heading compact-heading">
                <span className="section-number">FIG. 01</span>
                <h2 id="process-title">The detection path</h2>
              </div>
              <ol className="process-flow" aria-label="Threat-intelligence-to-detection workflow">
                {flow.map((item, index) => (
                  <li key={item}>
                    <span className="flow-number">0{index + 1}</span>
                    <span className="flow-label">{item}</span>
                    {index < flow.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
              <p className="figure-caption"><span>FIG. 01</span> Each stage leaves evidence or a decision that the next stage can use.</p>
            </section>

            <section className="content-section" id="roles" aria-labelledby="roles-title">
              <div className="section-heading">
                <span className="section-number">01 / PEOPLE</span>
                <h2 id="roles-title">Team roles and handoffs</h2>
              </div>
              <p className="section-lede">Assign a lead for each task. In a small group, one person can cover more than one role. Rotate analyst and reviewer duties so everyone practices both.</p>
              <div className="role-grid">
                {roles.map((role) => (
                  <div className="role-card" key={role.number}>
                    <span className="role-index">{role.number}</span>
                    <h3>{role.title}</h3>
                    <p>{role.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="content-section safety-section" id="lab-rules" aria-labelledby="lab-rules-title">
              <div className="section-heading">
                <span className="section-number">02 / SCOPE</span>
                <h2 id="lab-rules-title">Lab rules before every exercise</h2>
              </div>
              <div className="safety-panel">
                <div className="safety-title"><span className="safety-icon" aria-hidden="true">!</span><div><strong>Isolated, authorized training only</strong><span>Keep exercises inside the approved lab boundary.</span></div></div>
                <ul>
                  <li>Use disposable Windows VMs and a test SIEM. Never run exercises on production or systems outside the approved scope.</li>
                  <li>Before each test, record the VM snapshot, test name, technique, time window, and expected telemetry. Restore or clean up afterward.</li>
                  <li>Run only instructor-approved Atomic Red Team tests and prerequisites. Stop if the target or behavior differs from the exercise plan.</li>
                  <li>Keep real credentials, customer data, and sensitive logs out of the training repository and screenshots.</li>
                  <li>Validate example field names against the lab. Sysmon configuration, Windows auditing, and SIEM mappings vary by environment.</li>
                </ul>
              </div>
            </section>

            <section className="session-plan" aria-labelledby="session-plan-title">
              <div className="section-heading session-plan-heading">
                <span className="section-number">03 / THE WORKSHOP</span>
                <h2 id="session-plan-title">Eight sessions, from report to rule</h2>
              </div>
              <p className="section-lede">Each session names its purpose, assigns the work, and ends with an artifact the team can inspect or reuse.</p>
              <div className="session-list">
                {sessions.map((session) => <SessionCard session={session} key={session.number} />)}
              </div>
            </section>

            <section className="content-section sigma-section" aria-labelledby="sigma-title">
              <div className="section-heading">
                <span className="section-number">EXAMPLE / SIGMA</span>
                <h2 id="sigma-title">A rule starts with a hypothesis</h2>
              </div>
              <p className="section-lede">This teaching fragment shows the shape of a process-creation rule. Treat it as a starting point, then validate the logsource and field names in the target environment.</p>
              <div className="code-window">
                <div className="code-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>encoded-powershell.yml</span><span className="code-language">SIGMA</span></div>
                <pre><code>{`title: Encoded PowerShell command line
logsource:
  product: windows
  category: process_creation
detection:
  selection:
    Image|endswith: '\\powershell.exe'
    CommandLine|contains:
      - ' -enc '
      - ' -encodedcommand '
  condition: selection
level: medium`}</code></pre>
              </div>
              <p className="code-note"><span>NOTE</span> Example logic only. Verify YAML syntax, field mappings, command-line variants, and test behavior before using a rule.</p>
            </section>

            <section className="content-section finish-section" id="definition-of-done" aria-labelledby="done-title">
              <div className="section-heading">
                <span className="section-number">04 / QUALITY BAR</span>
                <h2 id="done-title">Definition of done</h2>
              </div>
              <p>A rule is not complete just because it parses. It needs a clear hypothesis, an available data source, validated logic, a repeatable test, documented tuning, an owner and review path, and a statement of known limitations.</p>
              <div className="done-checklist">
                <div><span>01</span><p>Can the analyst trace the rule to a behavior and its source evidence?</p></div>
                <div><span>02</span><p>Does the required telemetry arrive with the fields the rule expects?</p></div>
                <div><span>03</span><p>Has the team tested a positive case and recorded false-positive context?</p></div>
                <div><span>04</span><p>Can another reviewer reproduce, maintain, and safely tune the rule?</p></div>
              </div>
            </section>

            <section className="content-section references-section" id="references" aria-labelledby="references-title">
              <div className="section-heading">
                <span className="section-number">05 / SOURCE MATERIAL</span>
                <h2 id="references-title">References and tools</h2>
              </div>
              <p className="section-lede">Use the official project documentation to check technique mappings, rule syntax, and lab prerequisites.</p>
              <ul className="reference-list">
                <li><a href="https://attack.mitre.org/" target="_blank" rel="noreferrer">MITRE ATT&CK <span>Adversary tactics and techniques ↗</span></a></li>
                <li><a href="https://github.com/SigmaHQ/sigma" target="_blank" rel="noreferrer">Sigma Rules <span>Portable detection rule format ↗</span></a></li>
                <li><a href="https://learn.microsoft.com/sysinternals/downloads/sysmon" target="_blank" rel="noreferrer">Microsoft Sysmon <span>Windows system monitoring ↗</span></a></li>
                <li><a href="https://github.com/redcanaryco/atomic-red-team" target="_blank" rel="noreferrer">Atomic Red Team <span>Technique-aligned test library ↗</span></a></li>
                <li><a href="https://github.com/mitre-attack/attack-navigator" target="_blank" rel="noreferrer">ATT&CK Navigator <span>Technique mapping and layers ↗</span></a></li>
                <li><a href="https://github.com/SigmaHQ/pySigma" target="_blank" rel="noreferrer">pySigma <span>Sigma conversion framework ↗</span></a></li>
              </ul>
            </section>

            <footer className="article-footer">
              <div className="footer-mark" aria-hidden="true">SOC<span>.</span></div>
              <div><strong>Keep the evidence with the rule.</strong><p>Record what was tested, what changed, and what the next reviewer needs to know.</p></div>
              <a href="#top" className="footer-top">Back to top ↑</a>
            </footer>
          </article>
        </div>
      </main>
    </div>
  );
}
