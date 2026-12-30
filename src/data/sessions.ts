export type Session = {
  number: string;
  title: string;
  purpose: string;
  roles: string;
  steps: string[];
  deliverable: string;
};

export const sessions: Session[] = [
  {
    number: "01",
    title: "Detection foundations",
    purpose: "Build a shared vocabulary for logs, events, indicators, behaviors, and defensive detection.",
    roles: "The instructor sets the lab boundary and explains the Pyramid of Pain. Analysts inspect sample events. The telemetry operator starts Sysmon on the disposable VM. The reviewer checks that each conclusion is supported by fields in the event.",
    steps: [
      "Agree on the authorized lab boundary, the safety rules, and the difference between detection and incident response.",
      "Define a log as a collection of records and an event as one recorded occurrence. Identify where host events are collected and viewed.",
      "Compare an IOC, such as a hash or IP address, with a TTP: the behavior or method behind an activity.",
      "Walk through the Pyramid of Pain from hashes and infrastructure toward tools and adversary TTPs. Discuss which observations are more costly for an adversary to change.",
      "Start Sysmon with the approved lab configuration. Generate or select one benign process-creation event and inspect its fields.",
      "Have each analyst state what happened, cite the supporting fields, and name one conclusion the event alone cannot prove."
    ],
    deliverable: "A short glossary and one annotated Sysmon Event ID 1 example with sensitive values removed."
  },
  {
    number: "02",
    title: "MITRE ATT&CK and adversary behavior",
    purpose: "Turn a threat-intelligence report into evidence-based, consistently mapped behaviors.",
    roles: "The instructor supplies a short CTI excerpt and models one mapping. Analyst pairs extract behaviors. The reviewer challenges unsupported assumptions and checks the distinction between tactics, techniques, and sub-techniques.",
    steps: [
      "Read the report for observed actions, not only malware names, hashes, or infrastructure.",
      "Highlight each behavior and label it as a reported fact or an analyst inference.",
      "Map each behavior to the closest ATT&CK tactic, technique, and sub-technique. Record the technique ID and the sentence or evidence that supports it.",
      "Add the mappings to an ATT&CK Navigator layer and record confidence or source notes.",
      "Prioritize one technique using defensive relevance, available telemetry, and the value of a useful alert.",
      "Present the mapping to another pair. Revise any item that cannot be traced to evidence."
    ],
    deliverable: "An ATT&CK mapping sheet or Navigator layer with evidence and confidence notes."
  },
  {
    number: "03",
    title: "Data sources and logging",
    purpose: "Confirm that the selected behavior is observable before writing a detection.",
    roles: "The instructor connects behavior to telemetry. The lab operator configures the isolated Windows VM, Sysmon, and SIEM ingestion. Analysts list required event sources and fields. The reviewer verifies that the records arrive and are parsed.",
    steps: [
      "Ask: if this behavior occurs, which host or security log should record it? List the source and event category or ID.",
      "Write down the fields needed by a detector, the collection prerequisites, and any expected gaps.",
      "Verify the disposable Windows VM and SIEM connection. Use an approved Sysmon configuration and record its version and relevant settings.",
      "Generate one benign approved event or use an instructor-supplied sample. Confirm that it appears locally and in the SIEM.",
      "Check timestamps, host identity, process fields, parsing, and normalization. Record fields the SIEM renames or drops.",
      "If the required telemetry is missing, fix collection first or mark the behavior as not testable with the current data."
    ],
    deliverable: "A telemetry checklist listing data source, event type/ID, required fields, collection status, and known limitations."
  },
  {
    number: "04",
    title: "Write the first Sigma rule",
    purpose: "Convert a testable hypothesis into a portable Sigma rule and a working SIEM query.",
    roles: "The instructor explains Sigma structure and walks through an encoded-PowerShell hypothesis. Analysts write and translate the rule. The reviewer checks syntax, field mappings, test evidence, and false-positive notes.",
    steps: [
      "State the hypothesis in one sentence. Example: a process-creation event shows PowerShell with an encoded-command switch in its command line.",
      "Confirm the log source and fields from Session 3. Do not assume field names are the same in every Windows or SIEM configuration.",
      "Write the rule metadata and logic: title, ID, status, description, logsource, detection, condition, false-positive notes, and severity as appropriate.",
      "Keep the selection logic tied to the behavior. Explain exclusions instead of hiding them in broad conditions.",
      "Validate the Sigma YAML and translate it with pySigma or sigma-cli to the chosen SIEM target, such as SPL or KQL.",
      "Check the query against one known matching event and one normal event. Record target-specific field mappings."
    ],
    deliverable: "One reviewed Sigma rule, its translated SIEM query, a matching sample event, and an initial false-positive note."
  },
  {
    number: "05",
    title: "Test with Atomic Red Team",
    purpose: "Check the detection against an approved, repeatable test in an isolated lab.",
    roles: "The instructor approves the exact test and scope. The lab operator captures a VM snapshot and watches execution. Analysts compare expected and observed telemetry. The reviewer verifies evidence and classifies the result.",
    steps: [
      "Select the instructor-approved Atomic Red Team test for the ATT&CK technique. Read its prerequisites and cleanup guidance first.",
      "Confirm the target VM, snapshot, test window, and expected event fields. Verify that no production system is in scope.",
      "Run the approved test once. Do not change its scope or chain another test without approval.",
      "Search the SIEM for the expected event, check whether the rule fired, and save sanitized evidence.",
      "Classify the result as a true positive, false positive, or false negative. If telemetry was not generated, record a setup issue before calling it a detection failure.",
      "Clean up the test and restore the snapshot when required. Record the test ID, rule revision, result, and cleanup status."
    ],
    deliverable: "A reproducible test record with rule version, test ID, sanitized evidence, outcome, and cleanup status."
  },
  {
    number: "06",
    title: "Tuning and false-positive reduction",
    purpose: "Reduce noise without removing the behavior the rule is meant to detect.",
    roles: "The instructor leads the trade-off review. Analysts examine alerts and authorized environment context. The lab operator provides representative baseline events. The reviewer checks every exclusion and reruns the positive test after changes.",
    steps: [
      "Group alerts into true positives, false positives, and unresolved cases. Note which fields separate the groups.",
      "Identify expected administrative or service-account activity using approved environment knowledge, not guesswork.",
      "Make the narrowest useful change. Avoid broad allowlists or exclusions that suppress whole event classes.",
      "For Kerberoasting detections, assess RC4 (`TicketEncryptionType = 0x17`) in context, including expected encryption policy and legitimate service activity.",
      "Test both sides: the known positive case must still alert, while representative benign activity should not.",
      "Document each exception's rationale, scope, owner, review trigger, and residual risk."
    ],
    deliverable: "A tuned rule, before-and-after alert examples, regression results, and documented exclusions and residual risk."
  },
  {
    number: "07",
    title: "Detection-as-Code and measurement",
    purpose: "Make rule changes reviewable, repeatable, and measurable over time.",
    roles: "The instructor demonstrates the team workflow. Analysts create a branch and pull request. The reviewer approves or requests changes. The lab operator or CI owner runs syntax and regression checks.",
    steps: [
      "Store the Sigma rule, test notes, and documentation in the team's agreed Git repository and folder structure.",
      "Create a focused branch. Commit the rule with clear metadata, ATT&CK mapping, source requirements, and false-positive notes.",
      "Open a pull request that states the hypothesis, telemetry, test performed, expected behavior, and known limitations.",
      "Run available checks: YAML/Sigma validation, target conversion, metadata checks, and regression samples.",
      "Review correctness, portability, exclusion scope, and evidence. Merge only after the agreed review gate passes.",
      "Define metric scope and baseline. Track ATT&CK coverage, MTTD, and false-positive rate using consistent definitions."
    ],
    deliverable: "One reviewed change record or pull request, validation output, and concise metric definitions."
  },
  {
    number: "08",
    title: "Capstone: threat report to detection package",
    purpose: "Combine intelligence analysis, telemetry planning, rule writing, testing, tuning, and documentation.",
    roles: "Each team assigns an intelligence analyst, rule author, test/telemetry operator, and reviewer/presenter. The instructor approves the report and scope, then evaluates traceability and evidence. Rotate roles if the group is small.",
    steps: [
      "Select an instructor-approved CTI report and extract at least three relevant TTPs with evidence and confidence notes.",
      "Map behaviors to ATT&CK and prioritize those that fit the lab telemetry and defensive needs.",
      "For each behavior, document the hypothesis, required data source, expected fields, and collection gaps.",
      "Build at least three Sigma rules and translate each to the chosen SIEM query language.",
      "Test each rule with an approved technique-specific test or instructor-supplied event set. Preserve sanitized evidence and classify results.",
      "Tune safely, rerun positive tests, and document exclusions, assumptions, and limitations.",
      "Store the rules and test records as Detection-as-Code. Prepare a brief walkthrough of the threat-to-detection chain.",
      "Present the package and answer reviewer questions about telemetry, logic, tests, false positives, and maintenance."
    ],
    deliverable: "An evidence-backed ATT&CK mapping, at least three Sigma rules and target queries, test records, tuning notes, an organized repository, and a short presentation."
  }
];
