import ServicePage from "@/components/ServicePage";

export default function CorporateStrategy() {
  return (
    <ServicePage
      eyebrow="Corporate Strategy"
      title="A strategy the board can back and the business can run."
      lede="Strategy development and review for organisations at a decision point — where to compete, how to win, and what has to stop to pay for it."
      intro={[
        "Most strategy documents fail for a simple reason: they describe a direction without naming the trade-offs. StrategyEdge works with CEOs, boards and executive teams to set a direction that is specific enough to act on and funded well enough to run.",
        "Engagements range from a four-week review ahead of a board planning cycle to building the portfolio, operating model and measures that keep the strategy in use after the paper is signed.",
      ]}
      scenariosHeading="Where this fits"
      scenariosJumpLabel="What this covers"
      scenarios={[
        {
          title: "The direction is unclear",
          body: "Growth has stalled, the portfolio has spread, or the board wants an independent view before it commits capital to the next move.",
        },
        {
          title: "The planning cycle",
          body: "A strategy review ahead of the annual plan, where the executive team needs one agreed set of priorities and a clear view of what gets funded and what does not.",
        },
        {
          title: "The decision is already made",
          body: "The board has chosen a direction and the work is to test it, size it and turn it into a set of moves with owners and money attached.",
        },
        {
          title: "Portfolio questions",
          body: "Which businesses to back, which to fix, which to exit, and how the centre adds value rather than cost across a group.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Frame",
          body: "Where the organisation competes today, what has changed in the market, and the decisions the strategy has to settle.",
        },
        {
          title: "Choose",
          body: "Options tested against customers, competitors, capability and capital, ending in a small number of moves rather than a long list of aspirations.",
        },
        {
          title: "Embed",
          body: "Priorities, owners, measures and a first-year plan the executive team can run without the adviser in the room.",
        },
      ]}
      proof={[
        { value: "20+", label: "Years experience" },
        { value: "100+", label: "Projects delivered" },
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
          label: "Business transformation",
          href: "/business-transformation/",
          body: "Programme design and delivery when the strategy needs the operating model to change.",
        },
      ]}
    />
  );
}
