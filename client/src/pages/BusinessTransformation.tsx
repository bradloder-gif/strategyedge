import ServicePage from "@/components/ServicePage";

export default function BusinessTransformation() {
  return (
    <ServicePage
      eyebrow="Business Transformation"
      title="Transformation that changes how the business runs, not just how it reports."
      lede="Programme design and delivery for organisations that need to change cost, capability or operating model — with someone accountable for the sequence and the numbers."
      intro={[
        "Most transformation programmes have a plan, a budget and a steering committee. What they often lack is an owner who can resolve the trade-offs, hold the sequence, and say no to the work that does not pay for itself.",
        "StrategyEdge works inside the programme, alongside the executive team, from the diagnostic through to the point where the new operating model runs without external support.",
      ]}
      scenariosHeading="Where this fits"
      scenariosJumpLabel="What this covers"
      scenarios={[
        {
          title: "The cost base is out of step",
          body: "A business carrying a structure that made sense at a different scale, and a board that needs a cost position it can defend.",
        },
        {
          title: "Legacy systems and process",
          body: "An operating model built around systems and processes that no longer fit the customers, the volume or the margin.",
        },
        {
          title: "The programme has stalled",
          body: "A transformation with momentum in the papers but not in the business, where the same decisions keep returning to the same meeting.",
        },
        {
          title: "A transaction changed the shape",
          body: "Two operating models running in one business after an acquisition, and a need to settle the structure quickly.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Diagnose",
          body: "Where value leaks today — cost, process, structure, decisions — and which of it is worth fixing first.",
        },
        {
          title: "Design",
          body: "A programme with workstreams, owners, milestones and a benefit case tracked against the profit and loss, not the plan.",
        },
        {
          title: "Deliver",
          body: "Hands-on delivery leadership through the difficult middle, ending with the new operating model documented and owned by the business.",
        },
      ]}
      proof={[
        { value: "20+", label: "Years experience" },
        { value: "$700m+", label: "Value creation" },
        { value: "15+", label: "Industry sectors" },
        { value: "5–20,000+", label: "Employee scale" },
      ]}
      related={[
        {
          label: "Interim executive advisory",
          href: "/interim-executive-advisory/",
          body: "Operating leadership for the period when the programme needs an owner inside the business.",
        },
        {
          label: "Corporate strategy",
          href: "/corporate-strategy/",
          body: "The direction the transformation is meant to deliver, and the trade-offs behind it.",
        },
      ]}
    />
  );
}
