import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Type } from "./visuals";
export function Field() {
  const result = classify(0, 240);
  return (
    <div className="weighHero">
      <div className="wrap weighLayout">
        <div className="intro">
          <small>AI-assisted weighing platform</small>
          <Type
            phrases={[
              "Account for|every tonne.",
              "Account for|every load.",
              "Account for|every trip.",
            ]}
          />
          <p>
            TONNARY helps businesses match dispatch tickets to delivery receipts
            and{" "}
            <Link className="aiLink" to="/#ai">
              use AI to investigate weight differences
            </Link>
            .
          </p>
          <div className="actions">
            <Link className="btn" to="/contact">
              Request a demo <ArrowUpRight />
            </Link>
            <Link className="btn outlineBtn" to="/platform">
              Explore the platform <ArrowRight />
            </Link>
          </div>
        </div>
        <div
          className="reviewWindow"
          aria-label="Example AI ticket review"
          role="region"
        >
          <div className="windowTitle">
            <span aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            tonnary / ticket review
          </div>
          <div className="windowBody">
            <strong>› Compare delivery DO-418</strong>
            <div className="ticketGrid">
              <span>Weight</span>
              <span>Dispatch</span>
              <span>Receipt</span>
              <span>Gross</span>
              <span>42,840 kg</span>
              <span>42,840 kg</span>
              <span>Tare</span>
              <span>14,200 kg</span>
              <span>14,440 kg</span>
              <b>Net</b>
              <b>28,640 kg</b>
              <b>28,400 kg</b>
            </div>
            <strong>↓ AI review · 240 kg short</strong>
            <h3>{result.label}</h3>
            <p>
              The loaded weights match. Check why the empty truck weighed 240 kg
              more at the receiving site.
            </p>
            <Link className="more" to="/#ai">
              Try different readings <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
const groups = [
  {
    label: "Check the tare ticket",
    detail:
      "Compare the empty truck slips and trailer IDs. A change in tare can explain a net difference even when the loaded weights agree.",
    points: [
      [0, 240],
      [10, 180],
      [-15, 310],
      [0, -220],
      [5, -190],
      [-10, -320],
    ],
  },
  {
    label: "Check the loaded weight",
    detail:
      "Compare the gross readings and timestamps. Confirm the same vehicle and load reached both scales before assuming a shortage.",
    points: [
      [-240, 0],
      [-170, 10],
      [-315, -15],
      [190, 0],
      [250, 10],
      [330, 5],
    ],
  },
  {
    label: "Readings look consistent",
    detail:
      "The closest examples had small changes in both readings. Check the agreed tolerance before closing the delivery.",
    points: [
      [0, 0],
      [5, 10],
      [-10, -5],
      [15, 0],
      [0, -10],
    ],
  },
  {
    label: "Check the vehicle pairing",
    detail:
      "Both readings changed. Verify the tractor, trailer and trip references on the two tickets before comparing net weights.",
    points: [
      [210, 220],
      [300, 290],
      [180, 160],
      [-240, -230],
      [-190, -175],
      [-310, -295],
    ],
  },
];
function classify(gross: number, tare: number) {
  const matches = groups
    .flatMap((g) =>
      g.points.map(([x, y]) => ({ g, d: Math.hypot(x - gross, y - tare) })),
    )
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
  const winner = groups.find(
    (g) => matches.filter((m) => m.g === g).length >= 2,
  );
  return matches[0].d > 150 || !winner
    ? {
        label: "Review both tickets",
        detail:
          "The examples do not give a clear match. Verify the gross and empty weights independently.",
      }
    : winner;
}
export function Review() {
  const [gross, setGross] = useState(0),
    [tare, setTare] = useState(240);
  const result = classify(gross, tare);
  const kg = (n: number) => n.toLocaleString("en-CA") + " kg";
  return (
    <section className="review" id="ai">
      <div>
        <small>AI-assisted review</small>
        <h2>
          Why is the load
          <br />{" "}
          {gross === tare
            ? "in balance"
            : kg(Math.abs(gross - tare)) + (gross < tare ? " short" : " over")}
          ?
        </h2>
        <p>
          Two sites weigh the same truck. Change the receiving ticket to see
          where TONNARY suggests starting an investigation.
        </p>
        <details>
          <summary>How the AI works</summary>
          <p>
            A nearest-neighbour classifier compares the changes in loaded weight
            and empty weight with 23 labelled training examples. The three
            closest examples vote on what to check. If the matches are weak or
            disagree, the model asks for a manual review.
          </p>
          <p>
            This demonstration uses synthetic examples and runs in your browser.
            An operator verifies the evidence before changing any record.
          </p>
        </details>
      </div>
      <div className="balance">
        <small>Interactive example · DO-418</small>
        <div className="weigh">
          <b>Ticket</b>
          <b>Dispatch</b>
          <b>Receipt</b>
          <span>Gross</span>
          <span>42,840 kg</span>
          <span>{kg(42840 + gross)}</span>
          <span>Tare</span>
          <span>14,200 kg</span>
          <span>{kg(14200 + tare)}</span>
          <b>Net</b>
          <b>28,640 kg</b>
          <b>{kg(28640 + gross - tare)}</b>
        </div>
        <label>
          Loaded weight at receipt
          <input
            type="range"
            min="-400"
            max="400"
            step="10"
            value={gross}
            aria-valuetext={kg(42840 + gross)}
            onChange={(e) => setGross(+e.target.value)}
          />
        </label>
        <label>
          Empty weight at receipt
          <input
            type="range"
            min="-400"
            max="400"
            step="10"
            value={tare}
            aria-valuetext={kg(14200 + tare)}
            onChange={(e) => setTare(+e.target.value)}
          />
        </label>
        <div aria-live="polite">
          <h3>{result.label}</h3>
          <p>{result.detail}</p>
        </div>
        <button
          className="mt-4 underline"
          onClick={() => {
            setGross(0);
            setTare(240);
          }}
        >
          Reset example
        </button>
      </div>
    </section>
  );
}
export function Signup() {
  const [done, set] = useState(false);
  return (
    <div className="access">
      <section className="intro">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            set(true);
          }}
        >
          <small>TONNARY for business</small>
          <h1>Sign up</h1>
          {done ? (
            <div role="status">
              <h3>Explore the workspace</h3>
              <p>
                This preview hasn’t created an account or saved your details.
              </p>
              <Link className="btn mt-6" to="/platform">
                Open the demo <ArrowRight />
              </Link>
            </div>
          ) : (
            <>
              <p className="mb-5">
                Preview team registration. No account will be created.
              </p>
              {["Full name", "Company", "Work email"].map((s, i) => (
                <label key={s}>
                  {s}
                  <input
                    type={i === 2 ? "email" : "text"}
                    pattern={i === 2 ? undefined : ".*\\S.*"}
                    required
                  />
                </label>
              ))}
              <button className="btn w-full">
                Continue <ArrowRight />
              </button>
            </>
          )}
          <Link className="more mt-6" to="/signin">
            Already registered? Sign in
          </Link>
        </form>
      </section>
    </div>
  );
}
