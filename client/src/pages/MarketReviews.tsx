import ServicePage from "@/components/ServicePage";

export default function MarketReviews() {
  return (
    <ServicePage
      eyebrow="Market Reviews & Due Diligence"
      title="Commercial due diligence that answers the question the board asked."
      lede="Market reviews and commercial due diligence for corporate and private equity clients, written to a decision and delivered to the timeline the deal sets."
      intro={[
        "Diligence often arrives as a long document that describes a market without answering the question the investment committee asked. StrategyEdge works the other way: agree the questions, test them against customers, competitors and unit economics, and report what changes the decision.",
        "Engagements are usually short — a few weeks, sometimes less — and the output is written for the people who sign, not just for the file.",
      ]}
      scenariosHeading="Where this fits"
      scenariosJumpLabel="What this covers"
      scenarios={[
        {
          title: "Ahead of a bid",
          body: "Target screening and market review when the shortlist is long and the timeline is short.",
        },
        {
          title: "Commercial due diligence",
          body: "Customers, competitors, pricing and unit economics tested independently of the vendor's model.",
        },
        {
          title: "A market you do not know",
          body: "Adjacent or overseas markets where the organisation needs a grounded view before it commits people and capital.",
        },
        {
          title: "An existing position",
          body: "A review of where an asset or business unit actually sits in its market, and what that means for the next round of investment.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Agree the questions",
          body: "The handful of questions the board or investment committee needs answered, and the evidence that would change its mind.",
        },
        {
          title: "Test the market",
          body: "Customer and competitor interviews, demand and pricing analysis, and a hard look at the numbers behind the plan.",
        },
        {
          title: "Report to the decision",
          body: "A short written view with the findings, the risks, and the conditions under which the case works or fails.",
        },
      ]}
      proof={[
        { value: "100+", label: "Projects delivered" },
        { value: "15+", label: "Industry sectors" },
        { value: "Public & private", label: "Sector coverage" },
        { value: "20+", label: "Years experience" },
      ]}
      related={[
        {
          label: "M&A advisory & integration",
          href: "/mergers-acquisitions/",
          body: "The wider deal: target screening, deal support and post-acquisition integration.",
        },
        {
          label: "Corporate strategy",
          href: "/corporate-strategy/",
          body: "Turning what the diligence found into a direction the board can commit to.",
        },
      ]}
    />
  );
}
