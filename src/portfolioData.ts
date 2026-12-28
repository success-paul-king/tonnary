export const projects = [
  {
    id: "velquay",
    name: "Velquay Terminals",
    code: "VQT",
    sector: "Ports",
    photo: 0,
    colour: "#68cfe6",
    area: "St. Lawrence River, Québec",
    site: "Berth 4 → Transit shed",
    material: "Copper concentrate",
    partner: 1,
    title: "Closing a vessel call across two shifts",
    profile:
      "Velquay runs a bulk berth and two covered transit sheds. Its tally clerks close each vessel call against truck tickets from the quayside scales.",
    problem:
      "A vessel continued unloading after midnight. The gate system started a new day, but the shed crew kept the original vessel reference. The morning tally showed a short delivery while the next shift showed a surplus.",
    timeline: [
      [
        "12 Jan",
        "Mapped the berth scale, shed log and vessel manifest. The same gate ticket number could recur on different days.",
      ],
      [
        "26 Jan",
        "Piloted a match using vessel call, vehicle and gate timestamp. Night staff tested it against an overnight discharge.",
      ],
      [
        "16 Feb",
        "Introduced a handover queue for receipts either side of midnight. The tally supervisor now signs off each call separately.",
      ],
    ],
    outcome:
      "The supervisor can close the vessel call while keeping unconfirmed shed receipts in review. Clerks no longer have to reopen the entire shift ledger.",
    evidence:
      "The shed scan and gate log place one receipt after midnight. Reassign it to the vessel call and remove it from the following day's provisional tally.",
    metric: "Median call close time",
    before: 95,
    after: 38,
    unit: "min",
    owner: "Tally supervisor",
    limit: 1000,
    rows: [
      [3840000, 0, 0],
      [4126500, 28600, 28600],
      [3662200, 2100, 0],
      [4218000, 640, 0],
    ],
  },
  {
    id: "orvessa",
    name: "Orvessa Minerals",
    code: "OVM",
    sector: "Mining",
    photo: 1,
    colour: "#f5b56b",
    area: "Abitibi, Québec",
    site: "Mill 2 → Rail loadout",
    material: "Copper concentrate",
    partner: 0,
    title: "Following concentrate from mill to rail",
    profile:
      "Orvessa moves filtered concentrate from two mill stockpiles to a shared rail siding. Its shipment planner releases export lots for Velquay Terminals.",
    problem:
      "Operators sometimes diverted trucks when a stockpile filled up. Dispatch tickets retained the planned destination, leaving one pile short and another over its recorded balance.",
    timeline: [
      [
        "05 Jan",
        "Walked both haul routes and compared loader logs with the rail inventory book.",
      ],
      [
        "02 Feb",
        "Added an actual destination field alongside the planned pile and tested diverted loads on night shift.",
      ],
      [
        "09 Mar",
        "Rolled out a supervisor review for route changes before the weekly rail release.",
      ],
    ],
    outcome:
      "Planners can identify the exact diverted trip and correct the stockpile allocation before releasing a rail lot. Unverified diversions remain visible.",
    evidence:
      "The loader log confirms a truck tipped at pile B. Transfer the recorded receipt from pile A to pile B while preserving the original route.",
    metric: "Median route review",
    before: 48,
    after: 17,
    unit: "min",
    owner: "Stockpile controller",
    limit: 1500,
    rows: [
      [5812000, 800, 0],
      [6054000, 37200, 37200],
      [5628000, 3300, 0],
      [6213000, 1200, 0],
    ],
  },
  {
    id: "relaymere",
    name: "Relaymere Freight",
    code: "RMF",
    sector: "Logistics",
    photo: 7,
    colour: "#ab9aff",
    area: "Southern Ontario",
    site: "Transfer hub → Plant gate",
    material: "Steel coils",
    partner: 3,
    title: "Matching deliveries after a trailer swap",
    profile:
      "Relaymere operates a cross-dock and a regional fleet. It moves steel coils to Keldrix Works, often with a change of tractor at the transfer hub.",
    problem:
      "Proofs of delivery were indexed by tractor registration. After a relay, the receiving plant recorded a different tractor and the carrier had no reliable way to pair the two legs.",
    timeline: [
      [
        "02 Feb",
        "Compared signed delivery notes with dispatch records for the busiest plant lane.",
      ],
      [
        "23 Feb",
        "Tested matching on trailer ID, coil manifest and order reference across tractor changes.",
      ],
      [
        "23 Mar",
        "Added a handover check at the hub and routed incomplete manifests to dispatch control.",
      ],
    ],
    outcome:
      "A dispatcher can now follow a shipment through a tractor swap. Only movements with missing or conflicting references need a call to the plant.",
    evidence:
      "The signed delivery note lists the replacement tractor. The trailer seal and coil manifest agree, so link the unmatched receipt to the original order.",
    metric: "Median proof lookup",
    before: 22,
    after: 6,
    unit: "min",
    owner: "Dispatch controller",
    limit: 100,
    rows: [
      [348200, 40, 0],
      [391400, 23500, 23500],
      [326700, 450, 0],
      [374800, 0, 0],
    ],
  },
  {
    id: "keldrix",
    name: "Keldrix Works",
    code: "KDW",
    sector: "Manufacturing",
    photo: 4,
    colour: "#f58b80",
    area: "Hamilton, Ontario",
    site: "Receiving bay → Slitting line",
    material: "Steel coils",
    partner: 2,
    title: "Separating packaging from usable steel",
    profile:
      "Keldrix cuts incoming steel coils into narrower strips for component manufacturers. Its buyers compare supplier dispatches with accepted metal weight.",
    problem:
      "One receiving bay booked coils with protective saddles attached. The production line logged bare steel. Buyers spent each month investigating what appeared to be a recurring yield loss.",
    timeline: [
      [
        "19 Jan",
        "Traced supplier lots through goods receipt and the first production weigh-in.",
      ],
      [
        "16 Feb",
        "Recorded packaging separately and required a verified saddle count before adjusting a batch.",
      ],
      [
        "16 Mar",
        "Extended the check to both receiving bays and attached packaging slips to the monthly review.",
      ],
    ],
    outcome:
      "Buyers can distinguish packaging weight from unexplained material loss. The line team sees the accepted steel quantity and can still inspect the gross delivery.",
    evidence:
      "The packaging slip identifies eight 45 kg saddles. Exclude their combined weight from dispatched material for a like-for-like comparison.",
    metric: "Median batch review",
    before: 36,
    after: 12,
    unit: "min",
    owner: "Materials planner",
    limit: 60,
    rows: [
      [267000, 20, 0],
      [291600, 360, 360],
      [253400, 140, 0],
      [280800, 0, 0],
    ],
  },
  {
    id: "avennor",
    name: "Avennor Grain",
    code: "AVG",
    sector: "Agriculture",
    photo: 2,
    colour: "#c5d677",
    area: "Red River Valley, Manitoba",
    site: "Intake pit → Silo 6",
    material: "Spring wheat",
    partner: 0,
    title: "Reconciling grain after drying",
    profile:
      "Avennor receives wheat from growers, dries it and assembles export lots for transport to Velquay. Intake and silo teams report on different moisture bases.",
    problem:
      "The intake ticket recorded wet weight while storage recorded dried grain. Without a dryer run reference, a legitimate moisture change looked like a shortage.",
    timeline: [
      [
        "09 Feb",
        "Matched grower tickets to dryer runs and identified which readings used wet weight.",
      ],
      [
        "02 Mar",
        "Tested a separate moisture adjustment against signed dryer sheets for silo 6.",
      ],
      [
        "06 Apr",
        "Required a run reference and operator approval before posting a documented water loss.",
      ],
    ],
    outcome:
      "The elevator manager can explain documented moisture changes separately from unresolved differences. Missing dryer sheets still require review.",
    evidence:
      "The signed dryer log accounts for the water removed in this run. Deduct that measured water mass from intake for the comparison and retain the wet ticket.",
    metric: "Median silo close time",
    before: 72,
    after: 29,
    unit: "min",
    owner: "Elevator manager",
    limit: 300,
    rows: [
      [863000, 120, 0],
      [912000, 18240, 18240],
      [804600, 740, 0],
      [938400, 200, 0],
    ],
  },
  {
    id: "brackenrift",
    name: "Brackenrift Stone",
    code: "BRS",
    sector: "Quarry",
    photo: 3,
    colour: "#83b8ff",
    area: "Niagara Peninsula, Ontario",
    site: "Crusher 3 → Road depot",
    material: "Crushed limestone",
    partner: 2,
    title: "Tracing short loads to a stale tare",
    profile:
      "Brackenrift supplies road crews with graded aggregate. Contract hauliers, including Relaymere, collect several loads per vehicle each day.",
    problem:
      "The depot reused an empty weight after a truck changed its trailer. Its receiving tickets showed a shortage even when the two loaded readings agreed.",
    timeline: [
      [
        "26 Jan",
        "Reviewed repeat hauls and isolated trucks with changing trailer combinations.",
      ],
      [
        "09 Feb",
        "Paired each tare with its truck and trailer. Dispatchers checked exceptions against empty-scale slips.",
      ],
      [
        "02 Mar",
        "Introduced a fresh tare check after trailer changes and a signed review for historical corrections.",
      ],
    ],
    outcome:
      "The weigh clerk can trace a disputed delivery to the exact empty-scale slip. The original ticket stays available for the depot and carrier.",
    evidence:
      "The verified empty-scale slip reads 14,200 kg rather than 14,440 kg. Restore 240 kg to the receipt for DO-418 and retain both readings.",
    metric: "Median ticket review",
    before: 31,
    after: 9,
    unit: "min",
    owner: "Weigh clerk",
    limit: 100,
    rows: [
      [526400, 80, 0],
      [584200, 240, 240],
      [497600, 380, 0],
      [617800, 0, 0],
    ],
  },
];
export type Project = (typeof projects)[number];
export const number = (v: number) => v.toLocaleString("en-CA");
export function ledger(p: Project) {
  return p.rows.map(([sent, gap, credit], i) => {
    const received = sent - gap,
      adjustment = p.id === "keldrix" || p.id === "avennor" ? -credit : credit;
    const balance =
      sent + Math.min(0, adjustment) - received - Math.max(0, adjustment);
    return {
      id: p.code + "-26" + (18 + i),
      week: ["04 May", "11 May", "18 May", "25 May"][i],
      sent,
      received,
      adjustment,
      balance,
      status:
        balance > p.limit
          ? "Open"
          : credit
            ? "Adjusted"
            : balance
              ? "Within tolerance"
              : "Matched",
    };
  });
}
