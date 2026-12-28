import { Link } from "react-router-dom";
import {
  Layers,
  Zap,
  Building2,
  ArrowRight,
  Check,
  ChevronDown,
  Table2,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import "./pricing.css";

export const plans = [
  {
    name: "Essential",
    icon: Layers,
    tag: "One site",
    copy: "For a team that needs to check daily deliveries, spot missing tickets and reconcile weights at one facility.",
    scope: "Based on ticket volume and data sources.",
    action: "Contact sales",
    features: [
      "Weighing ticket register",
      "Spreadsheet and CSV imports",
      "Gross, tare and net weight checks",
      "Dispatch and receipt matching",
      "Weight difference alerts",
      "Daily movement reports",
    ],
  },
  {
    name: "Professional",
    icon: Zap,
    tag: "Connected sites",
    copy: "For teams tracking loads between facilities and investigating differences across routes, materials and shifts.",
    scope: "Based on sites, routes and matching rules.",
    action: "Request a demo",
    features: [
      "Multi-site material ledger",
      "Automated transaction matching",
      "Material-specific tolerances",
      "Investigation assignments",
      "Route and site comparisons",
      "Reconciliation trends",
    ],
  },
  {
    name: "Enterprise",
    icon: Building2,
    tag: "Complex networks",
    copy: "For organisations coordinating multiple business units with distinct systems, reporting needs and approval processes.",
    scope: "Based on integration and rollout requirements.",
    action: "Talk to sales",
    features: [
      "Custom ERP and API connections",
      "Business unit access controls",
      "Multi-stage review workflows",
      "Custom audit reporting",
      "Phased onboarding",
      "Tailored support arrangements",
    ],
  },
];
const questions = [
  [
    "How is TONNARY priced?",
    "Pricing depends on how many sites you manage, the number of tickets you process and the systems you need to connect. Include these details when requesting a quote.",
  ],
  [
    "Which plan fits a single facility?",
    "Start with Essential for daily ticket checks and reporting. Consider Professional if you also need assigned investigations or comparisons between routes.",
  ],
  [
    "Can we start at one site and expand later?",
    "A phased rollout can begin with one site. Identify the other sites and their data formats early so the initial setup can account for future transfers.",
  ],
  [
    "Can we keep our existing weighing software?",
    "A ticket export may be enough to get started. Direct connections depend on the software, available interfaces and permissions. Each integration needs a technical review.",
  ],
  [
    "What should we bring to a demo?",
    "Prepare a sample dispatch ticket and its matching receipt with sensitive details removed. Include a typical discrepancy and the tolerance your team uses.",
  ],
];
export default function Pricing() {
  return (
    <div className="pricing">
      <section>
        <div className="intro center">
          <small>
            <Layers size={16} />
            Flexible plans
          </small>
          <h1>
            From a single scale
            <br />
            <em>to a network of sites.</em>
          </h1>
          <p>
            Compare plans for your weighing operations. Each quote reflects your
            sites, ticket volume and the systems you need to connect.
          </p>
        </div>
        <div className="plans reveal">
          {plans.map(
            ({ name, icon: Icon, tag, copy, scope, features, action }, i) => (
              <article key={name}>
                <div className="flex items-center justify-between">
                  <Icon className="planIcon" />
                  {i === 1 && <small>Growth plan</small>}
                </div>
                <h2>{name}</h2>
                <strong>{tag}</strong>
                <p>{copy}</p>
                <div className="quote">
                  <small>Pricing</small>
                  <h3>Custom quote</h3>
                  <p>{scope}</p>
                </div>
                <small>Planned capabilities</small>
                <ul>
                  {[
                    ...(i ? ["Everything in " + plans[i - 1].name] : []),
                    ...features,
                  ].map((f) => (
                    <li key={f}>
                      <Check size={19} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  className={"btn " + (i === 1 ? "" : "outlineBtn")}
                  to={"/contact?plan=" + name}
                >
                  {action}
                  <ArrowRight />
                </Link>
              </article>
            ),
          )}
        </div>
        <details className="compare">
          <summary>
            <Table2 />
            Compare all plan features
            <ChevronDown />
          </summary>
          <div className="overflow-x-auto" tabIndex={0}>
            <table aria-label="Planned capabilities by plan">
              <thead>
                <tr>
                  <th>Capability</th>
                  {plans.map((p) => (
                    <th key={p.name}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((plan, i) =>
                  plan.features.map((f) => (
                    <tr key={f}>
                      <th scope="row">{f}</th>
                      {plans.map((p, j) => (
                        <td key={p.name}>
                          {j >= i ? (
                            <>
                              <Check aria-hidden size={18} />
                              <span className="sr-only">Included</span>
                            </>
                          ) : (
                            "—"
                          )}
                        </td>
                      ))}
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </details>
        <article className="custom">
          <Building2 className="planIcon" />
          <div>
            <h3>Have more complex requirements?</h3>
            <p>
              Tell us about your existing systems, approval process and rollout
              timeline so we can identify what needs a custom setup.
            </p>
          </div>
          <Link className="btn outlineBtn" to="/contact?plan=Enterprise">
            Speak with our team <ArrowRight />
          </Link>
        </article>
        <div className="questions">
          <div>
            <small>
              <MessageCircle size={18} />
              Frequently asked questions
            </small>
            <h2>
              Choosing <em>your plan.</em>
            </h2>
            <Link className="more" to="/contact">
              Get in touch <ArrowRight />
            </Link>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
        <small className="justify-center text-center">
          <ShieldCheck />
          Every tonne. Every movement. Every detail.
        </small>
      </section>
    </div>
  );
}
