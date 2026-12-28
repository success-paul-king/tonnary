export const sectors = [
  [
    "Ports and Terminals",
    "A vessel discharge can span hundreds of truck tickets. Group gate weights by shipment and compare the total with the manifest before closing the call.",
  ],
  [
    "Mining",
    "Ore changes hands between the pit, stockpile and plant. Pair haul records with plant receipts to isolate differences by route and shift.",
  ],
  [
    "Grain and Agriculture",
    "Moisture changes can complicate comparisons. Keep intake grades and moisture readings alongside silo receipts so reviewers can check the basis of each weight.",
  ],
  [
    "Quarries and Aggregates",
    "Split deliveries make short loads hard to trace. Link quarry tickets to site receipts and compare totals by order and aggregate grade.",
  ],
  [
    "Manufacturing",
    "A purchase order may arrive in several batches. Compare goods received with supplier weights before releasing a batch for production.",
  ],
  [
    "Recycling and Waste",
    "Rejected material can distort recovery figures. Separate returns from accepted loads and trace each adjustment to a transfer ticket.",
  ],
  [
    "Oil, Gas and Chemicals",
    "Volume and mass records can be confused during custody transfers. Flag incompatible units and keep conversion references with each batch.",
  ],
];
export const features = [
  [
    "Multi-source data integration",
    "Bring scale tickets, orders and delivery files into a common format.",
  ],
  [
    "Weighing record management",
    "Keep gross, tare and net weights together with their source tickets.",
  ],
  [
    "Automated transaction matching",
    "Pair dispatches with receipts using load references and delivery windows.",
  ],
  [
    "Weight reconciliation",
    "Compare like units against the agreed tolerance for each material.",
  ],
  [
    "Discrepancy detection",
    "Spot missing receipts, duplicate tickets and out-of-range loads.",
  ],
  [
    "Investigation management",
    "Assign a reviewer and keep evidence with each decision.",
  ],
  [
    "Material movement analytics",
    "Compare routes, commodities and shifts to spot recurring differences.",
  ],
  [
    "Audit-ready reporting",
    "Trace a reported balance back to individual tickets and adjustments.",
  ],
];
export const steps = [
  ["Collect Data", "Import dispatch tickets and destination receipts."],
  ["Validate Records", "Check references, units and duplicate entries."],
  ["Reconcile Weights", "Match loads and calculate the difference."],
  ["Investigate Differences", "Review exceptions and document the outcome."],
];
export const benefits = [
  ["Improve Accuracy", "Catch unit errors before totals reach a report."],
  ["Reduce Losses", "Find recurring shortages worth investigating."],
  ["Increase Visibility", "Follow a load across sites from one view."],
  ["Strengthen Accountability", "See who reviewed a difference and why."],
];
export const solutions = [
  [
    "Unexplained weight differences",
    "Compare origin and destination readings side by side. Check tare changes before attributing a shortage to transit.",
  ],
  [
    "Fragmented weighing records",
    "Link separate scale tickets, delivery notes and order numbers through a shared movement reference.",
  ],
  [
    "Poor material visibility",
    "Separate in-transit loads from confirmed receipts so teams know which balances are provisional.",
  ],
  [
    "Manual reconciliation",
    "Match routine deliveries by reference and time window. Reserve manual review for ambiguous pairs.",
  ],
  [
    "Incomplete investigation records",
    "Keep the original readings, correspondence and closure reason together for future review.",
  ],
  [
    "Weak operational accountability",
    "Give each open difference an owner and track unresolved cases through shift handover.",
  ],
];
export const connections = [
  [
    "Weighbridge software",
    "Start with a ticket export containing scale ID, time, gross and tare.",
  ],
  [
    "ERP systems",
    "Map purchase orders and goods receipts to movement references.",
  ],
  [
    "Spreadsheet imports",
    "Define required columns and validate date formats before loading a workbook.",
  ],
  [
    "CSV files",
    "Agree on delimiter, units and stable row IDs for repeat imports.",
  ],
  [
    "Industrial data platforms",
    "Align site codes and sensor timestamps with the ticket event.",
  ],
  [
    "External APIs",
    "Scope authentication, field mapping and retries with your technical team.",
  ],
];
export const resources = [
  [
    "Insight · When a short delivery needs review",
    "Compare the difference with the agreed tolerance. A small variance on one load may be routine. A pattern in the same direction over many loads deserves a closer look. Group exceptions by scale and shift before drawing conclusions.",
  ],
  [
    "Industry article · Closing a port shipment",
    "Start with a list of unique truck tickets. Separate cancelled trips and returns, then sum accepted net weights. Compare the result with the manifest and keep unmatched tickets open until the gate team confirms them.",
  ],
  [
    "Product guide · Investigating a mismatch",
    "Open the movement and compare both references. Verify units and timestamps, then check for a replacement ticket. Record the supporting evidence, assign a reviewer and capture the reason before closing the case.",
  ],
  [
    "Field notes · Gross, tare and net",
    "Gross is the loaded weight. Tare is the empty vehicle weight. Subtracting a 14.2 t tare from a 42.8 t gross gives 28.6 t of material. Always check that the tare belongs to the same vehicle configuration.",
  ],
];
export const routes = [
  "Home",
  "Platform",
  "Solutions",
  "Industries",
  "Integrations",
  "Our Work",
  "Pricing",
  "Resources",
  "About",
];
export const path = (s: string) =>
  s === "Home" ? "/" : "/" + s.toLowerCase().replaceAll(" ", "-");
