import ServicePage from "@/components/ServicePage";

export default function MergersAcquisitions() {
  return (
    <ServicePage
      eyebrow="M&A Advisory & Integration"
      title="M&A advice that survives contact with the operating business."
      lede="Target screening, commercial due diligence, deal support and post-acquisition integration — 50+ transactions across corporate and private equity acquirers."
      intro={[
        "Deals are usually won on the model and lost in the integration. StrategyEdge works both ends of that: the analysis that makes a board comfortable, and the operating plan that makes the synergies real.",
        "Engagements range from a three-week market review ahead of a bid to owning the first 100 days after completion, reporting to the deal team or to the CEO of the acquired business.",
      ]}
      scenariosHeading="Where this fits"
      scenarios={[
        {
          title: "Before you bid",
          body: "Target screening, market reviews and commercial due diligence when the timeline is short and the answer has to survive a board paper and an investment committee.",
        },
        {
          title: "After you sign",
          body: "Integration planning and execution: structure, reporting lines, retention of key people, synergy tracking, and someone accountable for the number the deal was approved on.",
        },
        {
          title: "Carve-outs and separations",
          body: "Untangling systems, contracts and teams from a parent company without losing customers, revenue or the people who run the operation.",
        },
        {
          title: "Portfolio review",
          body: "For private equity operating partners: where value is actually created across a portfolio, which assets need intervention, and what that intervention should be.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Frame",
          body: "The investment thesis, the value drivers it depends on, and the questions diligence has to answer before anyone commits capital.",
        },
        {
          title: "Test",
          body: "Market and commercial diligence — customers, competitors, unit economics, management capability — with the findings written to be acted on, not just referenced.",
        },
        {
          title: "Deliver",
          body: "An integration plan with named owners, milestones and a synergy number that keeps being tracked after the deal team has moved on to the next transaction.",
        },
      ]}
      proof={[
        { value: "50+", label: "Transactions" },
        { value: "40+", label: "Market reviews" },
        { value: "$700m+", label: "Value creation" },
        { value: "15+", label: "Industry sectors" },
      ]}
      related={[
        {
          label: "Interim executive advisory",
          href: "/interim-executive-advisory/",
          body: "Operating leadership for the period when the deal is done but the structure isn't.",
        },
        {
          label: "Client experience",
          href: "/#clients",
          body: "Private equity, ASX-listed, government and mid-market organisations across 15+ sectors.",
        },
      ]}
    />
  );
}
