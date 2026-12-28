import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Type } from "./visuals";
const slides = [
  ["mine", "Mining", "Haul truck at a rock face", 1],
  ["port", "Ports and terminals", "Container cranes above a cargo ship", 0],
  ["factory", "Manufacturing", "Machinery on a production floor", 4],
  ["quarry", "Quarries", "Aerial view of a stone quarry", 3],
  ["recycling", "Recycling", "Sorted material bales at a recycling yard", 5],
  ["plant", "Processing", "Pipes and towers at a processing plant", 6],
  ["fleet", "Fleet operations", "Technician beside a truck in a workshop", 7],
] as const;
export function Field() {
  const [n, show] = useState(0);
  const [file, name, alt, id] = slides[n];
  return (
    <div className="field">
      <div className="intro">
        <small>Industrial weighing software</small>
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
          <Link className="more" to="/platform">
            Explore the platform <ArrowRight />
          </Link>
        </div>
      </div>
      <figure>
        <img
          key={file}
          src={"/" + file + ".webp"}
          alt={alt}
          fetchPriority="high"
        />
        <figcaption>
          <Link
            aria-live="polite"
            to={id === 7 ? "/our-work/relaymere" : "/industries#sector" + id}
          >
            0{n + 1} / 07　 {name} <ArrowUpRight size={16} />
          </Link>
          <button
            aria-label="Previous photograph"
            onClick={() => show((n + 6) % 7)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next photograph"
            onClick={() => show((n + 1) % 7)}
          >
            <ArrowRight />
          </button>
        </figcaption>
      </figure>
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
