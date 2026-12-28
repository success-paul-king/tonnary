import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, Download, ArrowRight } from "lucide-react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReducedMotion } from "motion/react";
import { projects, ledger, number, type Project } from "./portfolioData";
import { Work } from "./operations";
import "./portfolio.css";

const url = (p: Project) => "/our-work/" + p.id;
const tint = (p: Project) => ({ "--ink": p.colour }) as React.CSSProperties;
function Mark({ p }: { p: Project }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      aria-hidden
    >
      <path
        d={
          [
            "M4 9L24 30 44 9M4 22L24 43 44 22M24 2V16",
            "M3 39L21 6 30 22 40 6M15 39L28 16 44 39Z",
            "M3 11H28L41 24 28 37H3M8 24H29M18 14L28 24 18 34",
            "M6 5V43M43 5L23 24 43 43M26 5L8 24 26 43",
            "M24 46V10M24 24Q5 23 6 6Q22 9 24 24M24 37Q42 37 42 20Q25 22 24 37",
            "M4 14L24 4 44 14 24 24ZM4 24L24 34 44 24M4 34L24 44 44 34",
          ][projects.indexOf(p)]
        }
      />
    </svg>
  );
}
function Photo({ p }: { p: Project }) {
  return (
    <div className="folioPhoto">
      <div
        className="photo"
        style={{
          backgroundImage:
            "url(/" +
            [
              "port",
              "mine",
              "plant",
              "quarry",
              "factory",
              "recycling",
              "plant",
              "fleet",
            ][p.photo] +
            ".webp)",
        }}
      />
      <div>
        <Mark p={p} />
        {p.name}
      </div>
    </div>
  );
}
function Index() {
  const [query, set] = useSearchParams();
  const active = query.get("industry") || "All";
  return (
    <>
      <div className="intro">
        <h1>
          Our work <em>in action.</em>
        </h1>
        <p>
          Follow a load through six industrial operations. Explore the rollout,
          inspect the records and see how each team explains a difference.
        </p>
        <Link className="more mt-5" to="/our-work#walkthrough">
          Try the interactive walkthrough <ArrowRight />
        </Link>
      </div>
      <div className="filters">
        {["All", ...projects.map((p) => p.sector)].map((s) => (
          <button
            key={s}
            aria-pressed={s === active}
            onClick={() => set(s === "All" ? {} : { industry: s })}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="cases">
        {projects
          .filter((p) => active === "All" || active === p.sector)
          .map((p) => (
            <Link key={p.id} to={url(p)} style={tint(p)}>
              <Photo p={p} />
              <div className="caseCopy">
                <small>{p.sector}</small>
                <h3>{p.title}</h3>
                <p>{p.metric}</p>
                <strong>
                  {p.before} → {p.after} {p.unit}
                </strong>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
      </div>
      <div id="walkthrough">
        <Work full />
      </div>
    </>
  );
}
function Story({ p }: { p: Project }) {
  const partner = projects[p.partner];
  return (
    <div className="story">
      <div>
        <small>Operational challenge</small>
        <h2>{p.title}</h2>
        <p>{p.problem}</p>
        <h3>What changed</h3>
        <p>{p.outcome}</p>
        <Link className="more mt-6" to={url(p) + "/dashboard"}>
          Inspect the dashboard <ArrowRight />
        </Link>
      </div>
      <article>
        <small>Implementation history · 2026</small>
        {p.timeline.map(([date, event]) => (
          <div className="mile" key={date}>
            <b>{date}</b>
            <p>{event}</p>
          </div>
        ))}
        <Link className="more" to={url(partner)}>
          Related operation · {partner.name}
          <ArrowUpRight />
        </Link>
      </article>
    </div>
  );
}
function Results({ p }: { p: Project }) {
  return (
    <div className="impact">
      <div>
        {p.metric}
        <strong>
          {p.before} → {p.after} {p.unit}
        </strong>
      </div>
      <div>
        Time reduction
        <strong>{Math.round(((p.before - p.after) * 100) / p.before)}%</strong>
      </div>
      <p>
        Median handling time in the four weeks before rollout compared with the
        first four weeks after launch.
      </p>
    </div>
  );
}
function Records({ p, report }: { p: Project; report: boolean }) {
  const rows = ledger(p);
  const [params, set] = useSearchParams();
  const row = rows.find((r) => r.id === params.get("batch")) || rows[1];
  const sum = (key: "sent" | "received" | "balance") =>
    rows.reduce((n, r) => n + r[key], 0);
  const reduced = useReducedMotion();
  const csv = [
    ["Fictional portfolio", p.name, p.site, p.material],
    [
      "Reference",
      "Week starting 2026",
      "Dispatch kg",
      "Receipt kg",
      "Adjustment kg (positive receipt, negative dispatch)",
      "Residual kg",
      "Status",
      "Tolerance kg",
      "Reviewer",
      "Evidence",
    ],
    ...rows.map((r) => [
      r.id,
      r.week,
      r.sent,
      r.received,
      r.adjustment,
      r.balance,
      r.status,
      p.limit,
      p.owner,
      r.adjustment ? p.evidence : "",
    ]),
  ]
    .map((cols) => cols.map((v) => JSON.stringify(v)).join(","))
    .join("\r\n");
  return (
    <article className="records">
      <small>04–31 May 2026 · {p.material}</small>
      <h3>{p.site}</h3>
      <div className="metrics">
        {[
          ["Dispatched", sum("sent")],
          ["Received", sum("received")],
          ["Residual", sum("balance")],
          ["Open batches", rows.filter((r) => r.status === "Open").length],
        ].map(([label, v], i) => (
          <div key={label}>
            {label}
            <b>
              {number(+v)} {i < 3 ? "kg" : ""}
            </b>
          </div>
        ))}
      </div>
      {!report ? (
        <>
          <h3>Weekly dispatch weight · tonnes</h3>
          <div style={{ height: 225 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={rows.map((r) => ({ ...r, tonnes: r.sent / 1000 }))}
              >
                <XAxis dataKey="week" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip
                  cursor={false}
                  contentStyle={{ background: "#111319" }}
                />
                <Bar
                  dataKey="tonnes"
                  fill={p.colour}
                  radius={[5, 5, 0, 0]}
                  isAnimationActive={!reduced}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <>
          <p className="my-5">
            The raw gap of {number(sum("sent") - sum("received"))} kg falls to{" "}
            {number(sum("balance"))} kg after documented adjustments. A weekly
            balance above {number(p.limit)} kg stays open for the{" "}
            {p.owner.toLowerCase()}.
          </p>
          <a
            className="more"
            href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
            download={p.id + "-reconciliation.csv"}
          >
            <Download />
            Download reconciliation CSV
          </a>
        </>
      )}
      <h3>Weekly batches</h3>
      <div className="ledger" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {[
                "Batch",
                "Week of",
                "Sent (kg)",
                "Received (kg)",
                "Residual (kg)",
                "Status",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={report && r === row ? "selected" : ""}>
                <td>
                  <Link to={url(p) + "/report?batch=" + r.id + "#review"}>
                    {r.id} ↗
                  </Link>
                </td>
                <td>{r.week}</td>
                <td>{number(r.sent)}</td>
                <td>{number(r.received)}</td>
                <td>{number(r.balance)}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {report ? (
        <div id="review">
          <div className="filters">
            {rows.map((r) => (
              <button
                key={r.id}
                aria-pressed={r === row}
                onClick={() =>
                  set({ batch: r.id }, { preventScrollReset: true })
                }
              >
                {r.id}
              </button>
            ))}
          </div>
          <small>
            {row.status} · {p.owner}
          </small>
          <h3>
            {row.id} · {number(row.sent - row.received)} kg raw difference
          </h3>
          <p>
            {row.adjustment
              ? p.evidence
              : row.status === "Open"
                ? "The gap exceeds tolerance. Request the original tickets and a second reading before approving an adjustment."
                : row.balance
                  ? "The difference is within tolerance. Keep both weights unchanged."
                  : "Both readings agree. No adjustment is required."}
          </p>
          <div className="math">
            {number(row.sent + Math.min(0, row.adjustment))} kg −{" "}
            {number(row.received + Math.max(0, row.adjustment))} kg ={" "}
            {number(row.balance)} kg remaining
          </div>
        </div>
      ) : (
        <Link className="more mt-6" to={url(p) + "/report"}>
          Review reconciliation <ArrowRight />
        </Link>
      )}
    </article>
  );
}
function Case({ p, view }: { p: Project; view: string }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div style={tint(p)}>
      <Link className="more mt-6" to="/our-work">
        <ArrowLeft />
        All projects
      </Link>
      <div className="story intro">
        <div>
          <small>
            {p.sector} · {p.area}
          </small>
          <h1>{p.name}</h1>
          <p>{p.profile}</p>
        </div>
        <Photo p={p} />
      </div>
      <div className="filters">
        {["Case study", "Dashboard", "Reconciliation report"].map((s, i) => {
          const part = ["", "dashboard", "report"][i];
          return (
            <Link
              aria-current={part === view ? "page" : undefined}
              key={s}
              to={url(p) + (part ? "/" + part : "") + "#workspace"}
            >
              {s}
            </Link>
          );
        })}
      </div>
      <div id="workspace">
        <small>
          {p.name} / {view || "Implementation"}
        </small>
        {view ? (
          <Records p={p} report={view === "report"} />
        ) : (
          <>
            <Results p={p} />
            <Story p={p} />
          </>
        )}
      </div>
      <Link className="more mt-10" to={url(next)}>
        Next project · {next.name}
        <ArrowRight />
      </Link>
    </div>
  );
}
export function Portfolio() {
  const { company, view = "" } = useParams();
  const p = projects.find((item) => item.id === company);
  if (company && (!p || !["", "dashboard", "report"].includes(view)))
    return <Navigate replace to="/our-work" />;
  return (
    <section className="folio">
      <small>Industry demonstrations · Fictional projects</small>
      {p ? <Case p={p} view={view} /> : <Index />}
    </section>
  );
}
