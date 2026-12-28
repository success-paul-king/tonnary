import { Capabilities, Console, Features, Workflow, Work } from "./operations";
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  ClipboardList,
  GitMerge,
  Scale,
  ScanLine,
  FileSearch,
  ChartSpline,
  ShieldCheck,
  Target,
  TrendingDown,
  Eye,
  Network,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";
import { features, steps, sectors, benefits } from "./data";
import { Type, Dashboard } from "./visuals";
export function Actions({ demo = false }) {
  return (
    <div className="actions">
      <Link className="btn" to={demo ? "/contact" : "/platform"}>
        {demo ? "Request a Demo" : "Explore the Platform"}
        <ArrowRight />
      </Link>
      <Link className="btn outlineBtn" to={demo ? "/platform" : "/contact"}>
        {demo ? "Explore the Platform" : "Request a Demo"}
      </Link>
    </div>
  );
}
export function Cards({
  items,
  kind = "",
}: {
  items: string[][];
  kind?: string;
}) {
  return (
    <div className={"gridSet reveal " + kind}>
      {items.map(([title, body], i) => {
        const Icon = (
          items === benefits
            ? [Target, TrendingDown, Eye, ShieldCheck]
            : [
                Database,
                ClipboardList,
                GitMerge,
                Scale,
                ScanLine,
                FileSearch,
                ChartSpline,
                Network,
              ]
        )[i];
        return (
          <article key={title}>
            {items === steps ? <small>0{i + 1}</small> : <Icon />}
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        );
      })}
    </div>
  );
}
export function Founders() {
  return (
    <section className="center">
      <small>Leadership</small>
      <h2>The minds behind the intelligence.</h2>
      <p>
        Building a smarter, more transparent and accountable future for
        industrial operations.
      </p>
      <div className="pair reveal">
        {["VINCENT PAUL SOMTOCHUKWU", "ANIETO SOPIA CHIAMAKA"].map(
          (name, i) => (
            <article key={name}>
              <svg aria-hidden viewBox="-90 -90 180 180">
                {Array.from({ length: 18 }, (_, j) => (
                  <polygon
                    key={j}
                    points={i ? "0,-82 72,42 -72,42" : "0,-80 80,0 0,80 -80,0"}
                    transform={
                      "rotate(" + j * 5 + ") scale(" + (1 - j * 0.033) + ")"
                    }
                    stroke={j % 4 ? "#bfc5d0" : "#ff303f"}
                    fill="none"
                  />
                ))}
              </svg>
              <h3>{name}</h3>
              <small>{i ? "Co-founder" : "Founder"}</small>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
export function Industries({ full = false }) {
  return (
    <div className={full ? "industryList" : "tiles reveal"}>
      {sectors.map(([name, copy], i) => {
        const photo = (
          <div
            className="photo"
            style={{
              backgroundPosition:
                (i % 3) * 50 + "% " + Math.floor(i / 3) * 50 + "%",
            }}
          />
        );
        return full ? (
          <article id={"sector" + i} key={name}>
            {photo}
            <div>
              <small>Industry / 0{i + 1}</small>
              <h3>{name}</h3>
              <p>{copy}</p>
              <Link to="/contact">Discuss your operation →</Link>
            </div>
          </article>
        ) : (
          <Link key={name} to={"/industries#sector" + i}>
            {photo}
            <ArrowUpRight />
            <strong>{name}</strong>
          </Link>
        );
      })}
    </div>
  );
}
function Overview() {
  return (
    <>
      <section className="split reveal">
        <div>
          <small>Platform overview</small>
          <h2>
            Connect. Compare.
            <br />
            Reconcile. Understand.
          </h2>
          <p>
            TONNARY connects weighing records with delivery notes and material
            movements. Follow each load from dispatch to receipt and trace
            differences back to the original tickets.
          </p>
          <Link className="more" to="/platform#capabilities">
            Explore capabilities <ArrowRight />
          </Link>
        </div>
        <Dashboard />
      </section>
    </>
  );
}
export function Platform() {
  return (
    <>
      <Console />
      <Workflow />
      <Features />
      <section>
        <small>Additional tools</small>
        <h2>Manage each movement.</h2>
        <Cards items={features} />
      </section>
    </>
  );
}
export function Home() {
  return (
    <>
      <div className="hero">
        <div className="scene" />
        <div className="scan" />
        <div className="readout">
          <Activity size={17} /> NET WEIGHT <b>28,640 kg</b>
        </div>
        <div className="wrap intro">
          <small>Industrial Intelligence Platform</small>
          <Type
            phrases={[
              "Independent intelligence for|every tonne.",
              "Independent intelligence for|every movement.",
              "Independent intelligence for|every transaction.",
              "Independent intelligence for|every operation.",
            ]}
          />
          <p>
            Connect weighing records, reconcile material movements and turn
            operational data into clear, actionable intelligence.
          </p>
          <Actions />
          <div className="trust">
            {[Database, ScanLine, ShieldCheck].map((Icon, i) => (
              <span key={i}>
                <Icon />
                {
                  [
                    "Works with existing systems",
                    "Detects weight discrepancies",
                    "Full investigation and audit trail",
                  ][i]
                }
              </span>
            ))}
          </div>
        </div>
      </div>
      <Capabilities />
      <Overview />
      <Work />
      <section className="sectors">
        <div className="flex justify-between items-center mb-6">
          <small>Industries we serve</small>
          <Link className="more" to="/industries">
            All industries <ArrowRight />
          </Link>
        </div>
        <Industries />
      </section>

      <section>
        <small>Benefits</small>
        <h2>Make each record count.</h2>
        <Cards items={benefits} kind="benefits" />
      </section>
    </>
  );
}
