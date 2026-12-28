import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { useReducedMotion, useInView, animate } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  YAxis,
} from "recharts";
gsap.registerPlugin(ScrollTrigger);
export function useScene(page: string) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".intro", {
        opacity: 0,
        y: 18,
        duration: 0.75,
        ease: "power3.out",
      });
      if (document.querySelector(".scene"))
        gsap.to(".scene", {
          yPercent: 6,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      document.querySelectorAll(".reveal").forEach((el) => {
        gsap.fromTo(
          el.children,
          { y: 16 },
          {
            y: 0,
            immediateRender: false,
            clearProps: "transform",
            duration: 0.62,
            stagger: el.classList.contains("flow") ? 0.26 : 0.075,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, [page]);
}
export function Type({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0),
    [n, setN] = useState(phrases[0].length);
  const phrase = phrases[index];
  const [erase, setErase] = useState(false);
  const fixed = phrases.every(
    (p) => p.split("|")[0] === phrases[0].split("|")[0],
  )
    ? phrase.indexOf("|") + 1
    : 0;
  useEffect(() => {
    if (reduced) return;
    const full = n === phrase.length;
    const timer = setTimeout(
      () => {
        if (erase && n <= fixed) {
          setIndex((i) => (i + 1) % phrases.length);
          setErase(false);
          setN(fixed);
        } else if (erase) setN(n - 1);
        else if (full) setErase(true);
        else setN(n + 1);
      },
      erase ? 28 : full ? 3800 : 58,
    );
    return () => clearTimeout(timer);
  }, [n, phrase, phrases.length, reduced, erase, fixed]);
  const [a, b] = (reduced ? phrases[0] : phrase.slice(0, n)).split("|");
  return (
    <h1 aria-label={phrases[0].replace("|", " ")}>
      <span aria-hidden>
        {a === "Independent intelligence for" ? (
          <>
            Independent
            <br />
            intelligence for
          </>
        ) : (
          a
        )}
        {b !== undefined && (
          <>
            <br />
            <em>{b}</em>
          </>
        )}
        <i />
      </span>
    </h1>
  );
}
function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null),
    seen = useInView(ref, { once: true }),
    reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced) return;
    const ctl = animate(0, value, {
      duration: 1,
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent = v.toLocaleString("en-US", {
            maximumFractionDigits: value % 1 ? 1 : 0,
          });
      },
    });
    return () => ctl.stop();
  }, [seen, value, reduced]);
  return <span ref={ref}>{value.toLocaleString("en-US")}</span>;
}
const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
  (day, i) => ({
    day,
    Received: [1240, 1520, 1380, 1850, 1620, 1940, 1730][i],
    Dispatched: [1170, 1460, 1280, 1640, 1510, 1850, 1690][i],
    Reconciled: [94, 96, 95, 98, 97, 99, 100][i],
  }),
);
export function Dashboard({ compact = false }) {
  const [trend, setTrend] = useState(false),
    reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null),
    seen = useInView(ref, { once: true });
  return (
    <div className="dashboard" ref={ref}>
      <div className="flex justify-between items-center gap-2">
        <strong>Operational overview</strong>
        <small>7 days</small>
      </div>
      <div className="metrics">
        {[
          "Total received",
          "Total dispatched",
          "Open discrepancies",
          "Reconciliation rate",
        ].map((s, i) => (
          <div key={s}>
            {s}
            <b>
              <Count value={[11280, 10600, 12, 97][i]} />
              {[" t", " t", "", "%"][i]}
            </b>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mb-4">
        {["Weight movement (t)", "Reconciliation trends (%)"].map((s, i) => (
          <button
            key={s}
            aria-pressed={trend === !!i}
            onClick={() => setTrend(!!i)}
          >
            {s}
          </button>
        ))}
      </div>
      <div style={{ height: compact ? 150 : 255 }}>
        {seen && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={week}>
              <CartesianGrid vertical={false} stroke="#292e38" />
              <XAxis dataKey="day" tickLine={false} />
              <YAxis width={40} domain={trend ? [90, 100] : [0, 2000]} />
              <Tooltip
                contentStyle={{ background: "#151821", borderColor: "#41434a" }}
              />
              {(trend ? ["Reconciled"] : ["Received", "Dispatched"]).map(
                (key, i) => (
                  <Area
                    key={key}
                    isAnimationActive={!reduced}
                    type="monotone"
                    dataKey={key}
                    strokeWidth={2}
                    stroke={i ? "#bccade" : "#ff303f"}
                    fill={i ? "#bccade" : "#ff303f"}
                    fillOpacity={0.12}
                  />
                ),
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
      {!trend && (
        <div className="text-center mb-3">
          <span className="text-red-400">● Received</span>　● Dispatched
        </div>
      )}
      <div className="metrics">
        {[
          ["Discrepancies by cause", "Tare 5 · Missing ticket 4 · Unit 3"],
          ["Open cases", "8 assigned · 4 awaiting review"],
          ["Site performance", "North 98% · South 96% matched"],
          ["Commodity receipts", "Ore 7,200 t · Grain 4,080 t"],
        ]
          .slice(0, compact ? 1 : 4)
          .map(([a, b]) => (
            <div key={a}>
              {a}
              <div className="mt-2 text-white">{b}</div>
            </div>
          ))}
      </div>
    </div>
  );
}
