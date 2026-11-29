import ServicePage from "@/components/ServicePage";

export default function InterimAdvisory() {
  return (
    <ServicePage
      eyebrow="Interim Executive Advisory"
      title="Interim executive leadership, without waiting on a recruitment cycle."
      lede="Experienced COO, strategy and transformation leadership for organisations that need someone accountable for delivery now — for a quarter, a year, or the length of a turnaround."
      intro={[
        "The gap in most transitions isn't a shortage of advice. It's a shortage of someone inside the business, with the mandate and the calendar, to make the calls and see them through.",
        "StrategyEdge works at COO, CSO and MD level, typically alongside an existing executive team rather than above it, and hands back to a permanent hire with the operating model already running.",
      ]}
      scenariosHeading="Where an interim executive helps"
      scenarios={[
        {
          title: "The seat is empty",
          body: "A COO, CSO or MD has left, been seconded or is on extended leave, and the operating rhythm can't wait the three months a permanent search takes.",
        },
        {
          title: "The programme has stalled",
          body: "A transformation has a plan, a budget and a steering committee, but no owner with the authority to resolve the trade-offs and hold the line on sequencing.",
        },
        {
          title: "A transaction just closed",
          body: "The deal is signed and someone has to own the first 100 days — structure, reporting lines, retention and the synergy number everyone committed to.",
        },
        {
          title: "The next step outgrows the team",
          body: "A new market, channel or capital structure needs capability the current executive team doesn't yet have, without adding a permanent layer.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Scope",
          body: "What the role owns, who it reports to, what decisions it can make alone, and how success will be measured at the end. Where the shape isn't clear, this starts as a short fixed-price diagnostic.",
        },
        {
          title: "Run",
          body: "On-site or hybrid, inside the executive team, with the cadence to drive the work week to week. The output is decisions and operating change, not a report at the end of the engagement.",
        },
        {
          title: "Hand over",
          body: "Documented operating model, decision record and pipeline, so the permanent hire inherits momentum rather than a folder of recommendations.",
        },
      ]}
      proof={[
        { value: "20+", label: "Years experience" },
        { value: "COO · CSO · MD", label: "Roles held" },
        { value: "$700m+", label: "Value creation" },
        { value: "15+", label: "Industry sectors" },
      ]}
      related={[
        {
          label: "M&A advisory & integration",
          href: "/mergers-acquisitions/",
          body: "Screening, commercial due diligence and the first 100 days after signature.",
        },
        {
          label: "Brad's profile",
          href: "/#profile",
          body: "Operating and strategy roles across Optus, Ovato, Ventia, TTI and Montpelier Asia Pacific.",
        },
      ]}
    />
  );
}
