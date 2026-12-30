import { Signup } from "./Field";
import { Portfolio } from "./Portfolio";
import { Work, Workflow } from "./operations";
import Pricing, { plans } from "./Pricing";
import SignIn from "./SignIn";
import { useState, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import { Menu, X, ChevronDown, ArrowUpRight, Mailbox } from "lucide-react";
import {
  routes,
  path,
  connections,
  resources,
  solutions,
  sectors,
} from "./data";
import { useScene, Type } from "./visuals";
import {
  Home,
  Platform,
  Founders,
  Cards,
  Industries,
  Actions,
} from "./sections";
import "@fontsource-variable/manrope";
import "./style.css";
import "./upgrade.css";
import "./editorial.css";
function Logo() {
  return (
    <Link to="/" aria-label="TONNARY home" className="logo">
      <img src="/mark.svg" alt="" />
      TONNARY
    </Link>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    [drop, set] = useState(false);
  const { pathname } = useLocation();
  return (
    <header
      className={pathname === "/" ? "front" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          toggle(false);
          set(false);
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <nav className={open ? "opened" : ""}>
          {routes
            .filter((s) => !["Home", "Our Work", "Resources"].includes(s))
            .map((s) => (
              <div key={s}>
                <Link to={path(s)}>
                  {s}
                  {(pathname === path(s) ||
                    pathname.startsWith(path(s) + "/")) && (
                    <motion.span layoutId="active" className="active" />
                  )}
                </Link>
                {s === "Industries" && (
                  <>
                    <button
                      aria-label="Industry links"
                      aria-expanded={drop}
                      onClick={() => set(!drop)}
                    >
                      <ChevronDown size={14} />
                    </button>
                    {drop && (
                      <aside>
                        {sectors.map(([name], i) => (
                          <Link key={name} to={"/industries#sector" + i}>
                            {name}
                          </Link>
                        ))}
                      </aside>
                    )}
                  </>
                )}
              </div>
            ))}
          <Link className="mobile" to="/signin">
            Sign In
          </Link>
        </nav>
        <div className="flex items-center gap-5">
          <Link className="signin" to="/signin">
            Sign In
          </Link>
          <Link className="btn" to="/signup">
            Sign up <ArrowUpRight />
          </Link>
          <button
            className="mobile"
            aria-expanded={open}
            aria-label="Navigation"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Contact() {
  const query = new URLSearchParams(useLocation().search);
  const plan = plans.find((p) => p.name === query.get("plan"));
  const [checked, set] = useState(false);
  return (
    <section className="contact intro">
      <div>
        <small>Contact</small>
        <h1>Request a Demo</h1>
        <p>
          Tell us where your material changes hands and what you need to
          reconcile. Include the systems you use today.
        </p>
      </div>
      <form
        onChange={() => set(false)}
        onSubmit={(e) => {
          e.preventDefault();
          set(true);
        }}
      >
        {[
          "Full name",
          "Work email",
          "Company",
          "Industry",
          "Country",
          "Message",
        ].map((label, i) => (
          <label key={label}>
            {label}
            {i === 3 ? (
              <select required defaultValue="">
                <option disabled value="">
                  Select an industry
                </option>
                {[...sectors.map((s) => s[0]), "Other"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : i === 5 ? (
              <textarea
                defaultValue={
                  plan
                    ? "I would like to discuss the TONNARY " +
                      plan.name +
                      " plan."
                    : ""
                }
                required
                minLength={10}
                rows={4}
                onInput={(e) =>
                  e.currentTarget.setCustomValidity(
                    e.currentTarget.value.trim().length < 10
                      ? "Enter at least 10 characters."
                      : "",
                  )
                }
              />
            ) : (
              <input
                required
                type={i === 1 ? "email" : "text"}
                pattern={i === 1 ? ".+@.+[.].+" : ".*\\S.*"}
              />
            )}
          </label>
        ))}
        <button className="btn">Validate enquiry</button>
        <p role="status">
          {checked
            ? "Enquiry validated. Nothing was sent or saved."
            : "Local validation only. Message delivery is unavailable."}
        </p>
      </form>
    </section>
  );
}
function Page({ name }: { name: string }) {
  if (name === "Our Work") return <Portfolio />;
  if (name === "Pricing") return <Pricing />;
  const pages: Record<string, string[]> = {
    Platform: [
      "One platform for weighing|and material intelligence.",
      "One platform for|weighing intelligence.",
    ],
    Solutions: [
      "Find the gap between|dispatch and delivery.",
      "Find the gap between|tickets and invoices.",
    ],
    Industries: [
      "Different materials.|One clear record.",
      "From pit to port.|Every load counts.",
    ],
    Integrations: [
      "Connect your existing systems.",
      "Connection options depend on available data, permissions and technical review. These are proposed integration paths.",
    ],
    Resources: [
      "Field guides and insights.",
      "Practical reading for weighing, logistics and operations teams.",
    ],
    About: [
      "Clarity for|every tonne.",
      "TONNARY brings weighing and material records together. Our mission is to give teams a shared, verifiable account of every material movement.",
    ],
    Privacy: [
      "Privacy Policy",
      "This site validates enquiries in your browser. It does not send form entries to a server or store them in an application database. Images and fonts are hosted locally.",
    ],
    Terms: [
      "Terms of Service",
      "Dashboard figures are illustrative. Confirm integration scope and operating requirements before using any example in a business decision.",
    ],

    Missing: ["Page not found", "Use the navigation to return to TONNARY."],
  };
  const [title, body] = pages[name];
  return (
    <>
      <section className={"intro page " + name.toLowerCase()}>
        <small>{name}</small>
        {name === "About" ? (
          <>
            <Type
              phrases={[
                title,
                "Clarity for|every load.",
                "Clarity for|every delivery.",
              ]}
            />
            <p>{body}</p>
          </>
        ) : title.includes("|") ? (
          <Type
            phrases={
              name === "Platform"
                ? [
                    title,
                    body,
                    "One platform for|material intelligence.",
                    "One platform for|operational intelligence.",
                  ]
                : name === "Solutions"
                  ? [title, body, "Find the gap between|orders and receipts."]
                  : [title, body]
            }
          />
        ) : (
          <>
            <h1>{title}</h1>
            <p>{body}</p>
          </>
        )}
        {name === "Solutions" && <Cards items={solutions} kind="three" />}
        {name === "Integrations" && <Cards items={connections} kind="three" />}
        {name === "Industries" && <Industries full />}
        {name === "Resources" && (
          <Link className="more mb-6" to="/our-work">
            Explore six fictional case studies →
          </Link>
        )}
        {name === "Resources" &&
          resources.map(([a, b]) => (
            <details key={a}>
              <summary>{a}</summary>
              <p>{b}</p>
            </details>
          ))}
        {name === "About" && (
          <>
            <div className="grid gap-8 lg:grid-cols-2 items-start">
              <div>
                <small>What TONNARY does</small>
                <h2>Follow a load from dispatch to delivery.</h2>
                <p>
                  TONNARY helps industrial teams answer three questions. How
                  much material left the supplier? How much arrived at the
                  destination? If the weights differ, what explains the gap?
                </p>
                <p>
                  At a mine, grain terminal or factory, the two sites may use
                  different weighing systems. TONNARY brings scale tickets,
                  delivery notes and order records together in a material
                  ledger, a shared history of each load. Teams can match records
                  by shipment reference, check that the units agree and compare
                  the net weight at each end.
                </p>
                <p>
                  When a receipt is missing or a difference exceeds the agreed
                  tolerance, a reviewer can trace the figures back to the
                  original tickets, record the evidence and document the
                  decision. Managers can then compare routes, sites and
                  materials to see where the same issue keeps coming up.
                </p>
              </div>
              <article>
                <small>Illustrative example</small>
                <h3>A grain delivery arrives 240 kg lighter.</h3>
                <dl className="my-6 divide-y divide-white/15 tabular-nums">
                  {["Dispatched", "Received", "Difference"].map((label, i) => (
                    <div key={label} className="flex justify-between py-3">
                      <dt>{label}</dt>
                      <dd className={i === 2 ? "text-red-400" : ""}>
                        {["28,640 kg", "28,400 kg", "240 kg"][i]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p>
                  The recorded difference alone cannot establish whether grain
                  was lost. The reviewer first checks that both tickets refer to
                  the same truck and trip.
                </p>
                <p className="mt-4">
                  Suppose the receiving site used an empty truck weight that was
                  240 kg too high. Subtracting that figure from the loaded
                  weight understated the delivery by exactly 240 kg. The
                  reviewer can attach the verified empty weight, explain the
                  correction and retain both original tickets for audit.
                </p>
                <Link className="more mt-6" to="/platform">
                  Explore the platform →
                </Link>
              </article>
            </div>
            <h2>What guides us</h2>
          </>
        )}
        {name === "About" && (
          <Cards
            kind="three"
            items={[
              [
                "Vision",
                "A future where suppliers and receivers can explain the same delivery from a shared record.",
              ],
              [
                "Values",
                "Precision in measurement, transparency in review and accountability for every adjustment.",
              ],
              [
                "Founding philosophy",
                "A weight only tells part of the story. Keep the ticket, the movement and the decision connected.",
              ],
            ]}
          />
        )}
      </section>
      {name === "About" && <Founders />}
      {name === "Platform" && <Platform />}
      {name === "Solutions" && (
        <>
          <Workflow solution />
          <Work />
        </>
      )}
    </>
  );
}
function App() {
  const { pathname, hash } = useLocation();
  useScene(pathname);
  useLayoutEffect(() => {
    document.title =
      "TONNARY · " +
      (pathname === "/" ? "Industrial Intelligence" : pathname.slice(1));
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/our-work/:company/:view?" element={<Portfolio />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          {[...routes.slice(1), "Privacy", "Terms"].map((name) => (
            <Route
              key={name}
              path={path(name)}
              element={<Page name={name} />}
            />
          ))}
          <Route path="*" element={<Page name="Missing" />} />
        </Routes>
        {pathname !== "/pricing" &&
          pathname !== "/signup" &&
          pathname !== "/signin" &&
          pathname !== "/contact" && (
            <div className="cta center">
              <h2>Take control of every tonne.</h2>
              <p>
                Bring a dispatch ticket and a delivery receipt to a walkthrough
                with our team.
              </p>
              <Actions demo />
            </div>
          )}
      </main>
      <footer className="wrap">
        {/^\/about\/?$/i.test(pathname) && (
          <div className="aboutPost">
            <div>
              <small>Established in 2025</small>
              <strong>
                Based in Canada<em>.</em>
              </strong>
            </div>
            <div>
              <small>
                <Mailbox aria-hidden size={19} /> Mailing address
              </small>
              <address>
                VINCENT PAUL SOMTOCHUKWU
                <br />
                PO BOX 6201 STN A<br />
                {"SIMON BC  V8X 3X2"}
                <br />
                CANADA
              </address>
            </div>
          </div>
        )}
        <div>
          <Logo />
          <p>Every tonne. Every movement. Every detail.</p>
        </div>
        {[
          ["Platform", "Platform", "Integrations", "Pricing"],
          ["Solutions", "Solutions", "Industries"],
          ["Company", "Our Work", "About", "Resources", "Contact"],
          ["Legal", "Privacy", "Terms"],
        ].map(([label, ...links]) => (
          <div key={label}>
            <b>{label}</b>
            {links.map((s) => (
              <Link key={s} to={path(s)}>
                {s === "Privacy"
                  ? "Privacy Policy"
                  : s === "Terms"
                    ? "Terms of Service"
                    : s}
              </Link>
            ))}
          </div>
        ))}
        <div className="col-span-full">
          © 2025 TONNARY　 ·　{" "}
          <a style={{ display: "inline" }} href="mailto:pv513344@gmail.com">
            pv513344@gmail.com
          </a>{" "}
          ·{" "}
          <a
            style={{ display: "inline" }}
            href="https://www.google.com/search?q=TONNARY+Canada+LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Search Google for TONNARY on LinkedIn
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </MotionConfig>,
);
