/* ============================================================
   FOOTER — StrategyEdge Executive Edge Design
   Deep navy with gradient bar at top
   ============================================================ */

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    if (href.startsWith("/")) {
      window.location.assign(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      // Section anchors live on the home page.
      window.location.assign(`/${href}`);
    }
  };

  return (
    <footer style={{ backgroundColor: "var(--navy-900)" }}>
      {/* Gradient accent bar */}
      <div
        style={{
          height: "3px",
          background: "linear-gradient(90deg, var(--navy-800) 0%, var(--accent-blue) 50%, var(--navy-800) 100%)",
        }}
      />

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-3">
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  letterSpacing: "0.12em",
                  color: "var(--white)",
                }}
              >
                STRATEGY<span style={{ color: "var(--accent-blue-light)" }}>EDGE</span>
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 300,
                color: "color-mix(in srgb, var(--white) 50%, transparent)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Consulting | Advisory
            </p>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "0.8125rem",
                fontWeight: 300,
                color: "color-mix(in srgb, var(--white) 50%, transparent)",
                lineHeight: 1.7,
                maxWidth: "18rem",
              }}
            >
              High-impact strategy and advisory services, delivered with the flexibility that modern organisations require.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h5
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "color-mix(in srgb, var(--white) 50%, transparent)",
                marginBottom: "1rem",
              }}
            >
              Navigation
            </h5>
            <ul className="space-y-2">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Corporate Strategy", href: "/corporate-strategy/" },
                { label: "Market Reviews & Due Diligence", href: "/market-reviews-due-diligence/" },
                { label: "Business Transformation", href: "/business-transformation/" },
                { label: "Growth & Innovation", href: "/growth-innovation/" },
                { label: "Interim Advisory", href: "/interim-executive-advisory/" },
                { label: "M&A Advisory", href: "/mergers-acquisitions/" },
                { label: "Profile", href: "#profile" },
                { label: "Clients", href: "#clients" },
                { label: "Contact", href: "#contact" },
                { label: "Privacy", href: "#privacy" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      // Hash links scroll on the home page and go home from a service page.
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        scrollTo(link.href);
                      }
                    }}
                    style={{
                      display: "inline-block",
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 300,
                      color: "color-mix(in srgb, var(--white) 50%, transparent)",
                      textDecoration: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--white) 50%, transparent)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "color-mix(in srgb, var(--white) 50%, transparent)",
                marginBottom: "1rem",
              }}
            >
              Contact
            </h5>
            <div className="space-y-3">
              <a
                href="mailto:brad.loder@strategyedge.com.au"
                style={{
                  display: "block",
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "color-mix(in srgb, var(--white) 50%, transparent)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--white) 50%, transparent)")}
              >
                brad.loder@strategyedge.com.au
              </a>
              <a
                href="tel:+61404442395"
                style={{
                  display: "block",
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "color-mix(in srgb, var(--white) 50%, transparent)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--white) 50%, transparent)")}
              >
                +61 404 442 395
              </a>
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "color-mix(in srgb, var(--white) 50%, transparent)",
                }}
              >
                Sydney, Australia
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid color-mix(in srgb, var(--white) 8%, transparent)" }}
        >
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 300,
              color: "color-mix(in srgb, var(--white) 50%, transparent)",
            }}
          >
            © {year} StrategyEdge Consulting & Advisory. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 300,
              color: "color-mix(in srgb, var(--white) 50%, transparent)",
            }}
          >
            <a
              href="https://abr.business.gov.au/ABN/View?abn=21109526607"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ABN 21 109 526 607 on the Australian Business Register (opens in a new tab)"
              style={{
                color: "color-mix(in srgb, var(--white) 60%, transparent)",
                textDecoration: "underline",
                textUnderlineOffset: "2px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "color-mix(in srgb, var(--white) 60%, transparent)")}
            >
              ABN 21 109 526 607
            </a>
            {" · Sydney, Australia"}
          </p>
        </div>
      </div>
    </footer>
  );
}
