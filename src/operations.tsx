import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  Scale,
  ScanLine,
  ChartSpline,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { Dashboard } from "./visuals";

const modules = [
  [
    "Weighing Record Management",
    "Weighing Records",
    "Keep gross, tare and net weights on the same ticket. Check the calculation without searching through separate files.",
    "Gross|42,840 kg",
    "Tare|14,200 kg",
    "Net dispatch|28,640 kg",
  ],
  [
    "Transaction Verification",
    "Verification",
    "Match the vehicle and order on both tickets before comparing weights. This prevents a second trip from being counted against the first.",
    "Truck|TR-08",
    "Delivery order|DO-418",
    "Ticket pair|Matched",
  ],
  [
    "Anomaly Detection",
    "Discrepancy Detection",
    "Compare the difference with the tolerance for this material. Direct attention to the loads that need review.",
    "Tolerance|100 kg",
    "Difference|240 kg",
    "Status|Review required",
  ],
  [
    "Material Reconciliation",
    "Material Reconciliation",
    "Place origin and destination weights side by side. Keep disputed quantities separate from confirmed receipts.",
    "Dispatch|28,640 kg",
    "Receipt|28,400 kg",
    "Unresolved|240 kg",
  ],
  [
    "Investigation Management",
    "Investigations",
    "Keep the original ticket alongside the verified tare. A reviewer can explain an adjustment without overwriting the original reading.",
    "Recorded tare|14,440 kg",
    "Verified tare|14,200 kg",
    "Adjustment|+240 kg",
  ],
  [
    "Reporting and Analytics",
    "Operational Analytics",
    "Review the corrected balance and export the decision trail. Compare recurring causes across shifts before changing a process.",
    "Corrected receipt|28,640 kg",
    "Final difference|0 kg",
    "Resolution|Tare corrected",
  ],
];
function Preview({
  index,
  portfolio = false,
}: {
  index: number;
  portfolio?: boolean;
}) {
  const m = modules[index];
  return (
    <div className="ticket">
      <small>{portfolio ? "Brackenrift · DO-418" : "DO-418"}</small>
      <h3>{m[1]}</h3>
      {m.slice(3).map((row) => {
        const [k, v] = row.split("|");
        return (
          <div key={k}>
            {k}
            <strong>{v}</strong>
          </div>
        );
      })}
    </div>
  );
}
export function Capabilities() {
  return (
    <section className="core">
      <small>Core capabilities</small>
      <div className="five reveal">
        {[0, 3, 2, 5, 4].map((id, i) => {
          const Icon = [
            ClipboardList,
            Scale,
            ScanLine,
            ChartSpline,
            ShieldCheck,
          ][i];
          return (
            <Link key={id} to={"/platform#module" + id}>
              <Icon />
              <h3>{i === 4 ? "Audit and Compliance" : modules[id][1]}</h3>
              <p>
                {
                  [
                    "Keep every ticket tied to its load.",
                    "Match dispatches to receipts.",
                    "Flag loads outside tolerance.",
                    "Compare sites, shifts and routes.",
                    "Trace adjustments to evidence.",
                  ][i]
                }
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function Workflow({ solution = false }) {
  const labels = solution
    ? [
        "Capture weighing data",
        "Track material",
        "Compare weights",
        "Investigate differences",
        "Confirm the balance",
      ]
    : [
        "Capture weighing records",
        "Verify transactions",
        "Detect anomalies",
        "Reconcile material movements",
        "Report and analyse",
      ];
  return (
    <section>
      <small>Workflow</small>
      <h2>From first reading to final balance.</h2>
      <ol className="five flow reveal steps">
        {labels.map((s, i) => (
          <li key={s}>
            <b>0{i + 1}</b>
            {s}
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Console() {
  const [tab, set] = useState(-1);
  return (
    <section className="console">
      <div className="rail">
        {["Overview", ...modules.map((m) => m[1])].map((s, i) => (
          <button
            key={s}
            aria-pressed={tab === i - 1}
            onClick={() => set(i - 1)}
          >
            {s}
          </button>
        ))}
      </div>
      {tab < 0 ? (
        <>
          <Dashboard />
          <a
            className="more mt-6"
            href="/overview.png"
            download="TONNARY-overview.png"
          >
            Download dashboard image <ArrowRight />
          </a>
        </>
      ) : (
        <div className="module" key={tab}>
          <Preview index={tab} />
          <div>
            <small>Sample transaction</small>
            <h2>{modules[tab][0]}</h2>
            <p>{modules[tab][2]}</p>
          </div>
        </div>
      )}
    </section>
  );
}
export function Features() {
  return (
    <section id="capabilities">
      <small>Platform capabilities</small>
      <h2>Inside a single delivery.</h2>
      {modules.map(([title, , body], i) => (
        <div className="module reveal" key={title} id={"module" + i}>
          <div>
            <small>0{i + 1} / 06</small>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
          <Preview index={i} />
        </div>
      ))}
    </section>
  );
}
export function Work({ full = false }) {
  const [stage, set] = useState(0);
  const steps = ["Weighing", "Reconciliation", "Investigation", "Resolution"];
  const ids = [0, 3, 4, 5];
  return (
    <section className={full ? "intro trial" : "trial"}>
      <small>
        {full ? "Interactive walkthrough" : "Interactive demonstration"}
      </small>
      {full ? (
        <h2>Inside the Brackenrift investigation.</h2>
      ) : (
        <h2>Our Work in Action.</h2>
      )}
      <div className="rail">
        {steps.map((s, i) => (
          <button key={s} aria-pressed={stage === i} onClick={() => set(i)}>
            0{i + 1}　{s}
          </button>
        ))}
      </div>
      <div className="module" key={stage}>
        <div>
          <small>Brackenrift Stone → Road depot</small>
          <h3>
            {
              [
                "Weigh the aggregate load.",
                "A 240 kg difference.",
                "Check the empty weight.",
                "The load balances.",
              ][stage]
            }
          </h3>
          <p>
            {
              [
                "Truck TR-08 weighs 42,840 kg loaded. Subtract its empty weight to find the net quantity leaving the quarry.",
                "The receiving yard recorded 28,400 kg. The difference exceeds the 100 kg tolerance. Check the original readings before assuming material was lost.",
                "Both sites recorded the same gross weight. The destination used a tare 240 kg above the verified empty weight. Apply the correction to the receipt.",
                "The corrected receipt matches dispatch. Both original tickets and the reason for the adjustment remain in the record.",
              ][stage]
            }
          </p>
          <button className="btn mt-6" onClick={() => set((stage + 1) % 4)}>
            {
              [
                "Compare tickets",
                "Investigate difference",
                "Apply verified tare",
                "Replay example",
              ][stage]
            }
            {stage === 3 ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
        <Preview index={ids[stage]} portfolio={full} />
      </div>
      {!full && (
        <Link className="more mt-6" to="/our-work">
          Explore Our Work <ArrowRight />
        </Link>
      )}
      {full && (
        <Link
          className="more mt-6"
          to="/our-work/brackenrift/report?batch=BRS-2619#review"
        >
          Inspect the correction in batch BRS-2619 <ArrowRight />
        </Link>
      )}
    </section>
  );
}
