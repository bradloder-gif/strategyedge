import ServicePage from "@/components/ServicePage";

export default function GrowthInnovation() {
  return (
    <ServicePage
      eyebrow="Growth & Innovation"
      title="Growth built on evidence, not on the size of the ambition."
      lede="Growth strategy, new market entry and strategic partnerships for organisations that need a next source of revenue and a credible path to it."
      intro={[
        "Growth plans usually fail in the same place: the ambition is set before the evidence is gathered, and the first year of work is spent proving the market is smaller than the paper said.",
        "StrategyEdge works from the customer and the economics outward — which segments, which channels, what has to be built, and what the organisation should partner for rather than own.",
      ]}
      scenariosHeading="Where this fits"
      scenariosJumpLabel="What this covers"
      scenarios={[
        {
          title: "Core growth has flattened",
          body: "The existing business is mature and the next leg has to come from adjacent customers, products or markets.",
        },
        {
          title: "New market entry",
          body: "Domestic or international expansion where the organisation needs a grounded view of demand, competitors and the cost of entry.",
        },
        {
          title: "Partnerships and channels",
          body: "Build, buy or partner decisions, and the commercial structure that makes a partnership worth signing.",
        },
        {
          title: "Innovation with a return",
          body: "Ideas and ventures tested against a business case rather than a pitch, with a clear view of what has to be true for them to work.",
        },
      ]}
      stepsHeading="How an engagement runs"
      steps={[
        {
          title: "Find the opening",
          body: "Customer, segment and competitor analysis to locate growth the organisation can actually reach.",
        },
        {
          title: "Size and test",
          body: "Demand, pricing, cost to serve and capability tested before capital is committed.",
        },
        {
          title: "Build the route",
          body: "A market entry or growth plan with owners, partners, milestones and a first-year budget.",
        },
      ]}
      proof={[
        { value: "15+", label: "Industry sectors" },
        { value: "100+", label: "Projects delivered" },
        { value: "$700m+", label: "Value creation" },
        { value: "Public & private", label: "Sector coverage" },
      ]}
      related={[
        {
          label: "Corporate strategy",
          href: "/corporate-strategy/",
          body: "Setting the direction and the trade-offs that growth has to fit inside.",
        },
        {
          label: "Market reviews & due diligence",
          href: "/market-reviews-due-diligence/",
          body: "Testing a market, a target or a partnership before the organisation commits.",
        },
      ]}
    />
  );
}
