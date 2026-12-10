/* ============================================================
   SERVICES — StrategyEdge Executive Edge Design
   Dark navy background with diagonal top edge
   ============================================================ */

import { useEffect, useRef } from "react";
import { BarChart2, Search, GitMerge, Zap, Globe, Shield, ArrowRight } from "lucide-react";

const TEXTURE_BG = "/images/services-texture.jpg"; // dark navy texture

type Service = {
  icon: typeof BarChart2;
  title: string;
  body: string;
  link?: { label: string; href: string };
};

const services: Service[] = [
  {
    icon: BarChart2,
    title: "Corporate Strategy",
    body: "Developing and refining corporate strategy, identifying growth opportunities, and defining the strategic direction for organisations at critical inflection points.",
    link: { label: "Corporate strategy", href: "/corporate-strategy/" },
  },
  {
    icon: GitMerge,
    title: "Mergers & Acquisitions",
    body: "End-to-end M&A support including target identification, due diligence, deal structuring, and post-acquisition integration. 40+ transactions delivered.",
    link: { label: "M&A advisory & integration", href: "/mergers-acquisitions/" },
  },
  {
    icon: Search,
    title: "Market Reviews & Due Diligence",
    body: "Rigorous market analysis and commercial due diligence for private equity and corporate clients, delivering critical insights under demanding timelines.",
    link: { label: "Market reviews & due diligence", href: "/market-reviews-due-diligence/" },
  },
  {
    icon: Zap,
    title: "Business Transformation",
    body: "Designing and implementing transformation programmes that create and capture new sources of value, overcoming legacy structures, processes, and cultures.",
    link: { label: "Business transformation", href: "/business-transformation/" },
  },
  {
    icon: Globe,
    title: "Growth & Innovation",
    body: "Identifying and pursuing growth opportunities through innovation, new market entry, and strategic partnerships across domestic and international markets.",
    link: { label: "Growth & innovation", href: "/growth-innovation/" },
  },
  {
    icon: Shield,
    title: "Interim Executive Advisory",
    body: "Providing experienced interim executive leadership and advisory support at COO, CSO, and MD level during periods of transition or accelerated change.",
    link: { label: "Interim executive advisory", href: "/interim-executive-advisory/" },
  },
];

function RevealCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className="fade-up">{children}</div>;
}

export default function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      className="relative py-24 lg:py-32"
      style={{
        backgroundImage: `url(${TEXTURE_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        clipPath: "polygon(0 5%, 100% 0, 100% 95%, 0 100%)",
        marginTop: "-3rem",
        marginBottom: "-3rem",
        paddingTop: "8rem",
        paddingBottom: "8rem",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--navy-700) 97%, transparent) 0%, color-mix(in srgb, var(--navy-700) 93%, transparent) 100%)" }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <div ref={headingRef} className="fade-up mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ backgroundColor: "var(--accent-blue-light)" }} />
              <span
                className="section-label"
                style={{ color: "var(--accent-blue-bright)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.2em", fontSize: "0.7rem" }}
              >
                What We Do
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                color: "var(--white)",
                lineHeight: 1.2,
              }}
            >
              Services & Capabilities
            </h2>
          </div>
          <p
            className="max-w-sm"
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "0.9375rem",
              fontWeight: 300,
              color: "color-mix(in srgb, var(--white) 60%, transparent)",
              lineHeight: 1.7,
            }}
          >
            Flexible engagement models tailored to your organisation's needs — from discrete advisory to embedded execution.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "color-mix(in srgb, var(--white) 8%, transparent)" }}>
          {services.map((service, i) => (
            <RevealCard key={service.title} delay={i * 80}>
              <div
                className="p-8 h-full group transition-colors duration-300"
                style={{ backgroundColor: "color-mix(in srgb, var(--navy-700) 60%, transparent)" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--accent-blue) 15%, transparent)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--navy-700) 60%, transparent)")}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "var(--accent-blue)" }}
                  >
                    <service.icon size={17} color="currentColor" style={{ color: "var(--white)" }} />
                  </div>
                  <h4
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      color: "var(--white)",
                      lineHeight: 1.3,
                    }}
                  >
                    {service.title}
                  </h4>
                </div>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.875rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 65%, transparent)",
                    lineHeight: 1.75,
                  }}
                >
                  {service.body}
                </p>
                {service.link && (
                  <a
                    href={service.link.href}
                    className="inline-flex items-center gap-1.5 mt-4"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--accent-blue-bright)",
                      textDecoration: "none",
                    }}
                  >
                    {service.link.label}
                    <ArrowRight size={13} />
                  </a>
                )}
              </div>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}
