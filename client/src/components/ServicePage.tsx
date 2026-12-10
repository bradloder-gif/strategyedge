/* ============================================================
   SERVICE PAGE — shared layout for the service landing pages
   Dark hero band, cream body, navy proof strip, CTA back to the
   enquiry form on the home page.
   ============================================================ */

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Card = { title: string; body: string };
type Step = { title: string; body: string };
type ProofPoint = { value: string; label: string };
type RelatedLink = { label: string; href: string; body: string };

export type ServicePageProps = {
  eyebrow: string;
  title: string;
  lede: string;
  intro: string[];
  scenariosHeading?: string;
  scenariosJumpLabel?: string;
  scenarios: Card[];
  stepsHeading?: string;
  steps: Step[];
  proof: ProofPoint[];
  related: RelatedLink[];
};

const TEXTURE_BG = "/images/services-texture.jpg";
const CONTACT_EMAIL = "brad.loder@strategyedge.com.au";

const bodyText: React.CSSProperties = {
  fontFamily: "'Barlow', sans-serif",
  fontSize: "1rem",
  fontWeight: 300,
  color: "var(--ink-600)",
  lineHeight: 1.8,
  marginBottom: "1rem",
};

const sectionHeading: React.CSSProperties = {
  fontFamily: "'Playfair Display', serif",
  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
  fontWeight: 700,
  color: "var(--navy-800)",
  lineHeight: 1.2,
  marginBottom: "2.5rem",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  letterSpacing: "0.2em",
  fontSize: "0.7rem",
  fontWeight: 600,
  textTransform: "uppercase",
  color: "var(--accent-blue)",
};

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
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
  return <div ref={ref} className={`fade-up ${className}`}>{children}</div>;
}

export default function ServicePage({
  eyebrow,
  title,
  lede,
  intro,
  scenariosHeading = "Where this fits",
  scenariosJumpLabel,
  scenarios,
  stepsHeading = "How an engagement runs",
  steps,
  proof,
  related,
}: ServicePageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--offwhite)" }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold"
        style={{
          fontFamily: "'Barlow', sans-serif",
          backgroundColor: "var(--white)",
          color: "var(--navy-800)",
          boxShadow: "0 4px 16px color-mix(in srgb, var(--black) 25%, transparent)",
        }}
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main" tabIndex={-1}>
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{
            backgroundImage: `url(${TEXTURE_BG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            paddingTop: "9rem",
            paddingBottom: "6rem",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--navy-700) 97%, transparent) 0%, color-mix(in srgb, var(--navy-700) 92%, transparent) 55%, color-mix(in srgb, var(--navy-700) 82%, transparent) 100%)",
            }}
          />
          <div className="container relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 mb-8"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 400,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <a href="/" style={{ color: "color-mix(in srgb, var(--white) 55%, transparent)", textDecoration: "none" }}>
                Home
              </a>
              <span aria-hidden="true" style={{ color: "color-mix(in srgb, var(--white) 30%, transparent)" }}>
                /
              </span>
              <span style={{ color: "var(--accent-blue-bright)" }}>{eyebrow}</span>
            </nav>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ backgroundColor: "var(--accent-blue-light)" }} />
              <span style={{ ...labelStyle, color: "var(--accent-blue-bright)" }}>{eyebrow}</span>
            </div>

            <h1
              className="text-white max-w-3xl"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
                fontWeight: 700,
                lineHeight: 1.12,
                marginBottom: "1.5rem",
              }}
            >
              {title}
            </h1>

            <p
              className="max-w-2xl"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "1.0625rem",
                fontWeight: 300,
                color: "color-mix(in srgb, var(--white) 72%, transparent)",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
              }}
            >
              {lede}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="/#contact" className="btn-primary" style={{ textDecoration: "none" }}>
                <span>Start a conversation</span>
                <ArrowRight size={16} />
              </a>
              <a href="#where-this-fits" className="btn-outline-white" style={{ textDecoration: "none" }}>
                <span>{scenariosJumpLabel ?? scenariosHeading}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="py-20 lg:py-24">
          <div className="container">
            <div className="max-w-3xl">
              {intro.map((paragraph) => (
                <p key={paragraph} style={bodyText}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Scenarios */}
        <section id="where-this-fits" className="pb-20 lg:pb-24">
          <div className="container">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-line" />
                <span style={labelStyle}>Typical situations</span>
              </div>
              <h2 style={sectionHeading}>{scenariosHeading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {scenarios.map((scenario, i) => (
                <Reveal key={scenario.title} delay={i * 60}>
                  <div
                    className="p-8 h-full"
                    style={{
                      backgroundColor: "var(--white)",
                      borderTop: "3px solid var(--accent-blue)",
                      boxShadow: "0 2px 12px color-mix(in srgb, var(--navy-700) 6%, transparent)",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--navy-800)",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {scenario.title}
                    </h3>
                    <p style={{ ...bodyText, fontSize: "0.9375rem", marginBottom: 0 }}>{scenario.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="pb-20 lg:pb-24">
          <div className="container">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-line" />
                <span style={labelStyle}>Engagement shape</span>
              </div>
              <h2 style={sectionHeading}>{stepsHeading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 80}>
                  <div className="h-full">
                    <div
                      className="w-11 h-11 flex items-center justify-center mb-5"
                      style={{ backgroundColor: "var(--navy-800)" }}
                    >
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1rem",
                          fontWeight: 700,
                          color: "var(--white)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--navy-800)",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p style={{ ...bodyText, fontSize: "0.9375rem", marginBottom: 0 }}>{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Proof strip */}
        <section className="pb-20 lg:pb-24">
          <div className="container">
            <Reveal>
              <div
                className="flex flex-wrap gap-10 justify-center p-10"
                style={{ backgroundColor: "var(--navy-800)" }}
              >
                {proof.map((point) => (
                  <div key={point.label} className="text-center">
                    <div
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.9rem",
                        fontWeight: 700,
                        color: "var(--white)",
                        lineHeight: 1,
                      }}
                    >
                      {point.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 400,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "color-mix(in srgb, var(--white) 50%, transparent)",
                        marginTop: "0.45rem",
                      }}
                    >
                      {point.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Related */}
        <section className="pb-20 lg:pb-24">
          <div className="container">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <div className="accent-line" />
                <span style={labelStyle}>Keep reading</span>
              </div>
              <h2 style={sectionHeading}>Related</h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map((link, i) => (
                <Reveal key={link.href} delay={i * 60}>
                  <a
                    href={link.href}
                    className="card-hover block p-8 h-full group"
                    style={{
                      backgroundColor: "var(--white)",
                      border: "1px solid color-mix(in srgb, var(--navy-700) 10%, transparent)",
                      textDecoration: "none",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--navy-800)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {link.label}
                    </h3>
                    <p style={{ ...bodyText, fontSize: "0.9rem", marginBottom: "1rem" }}>{link.body}</p>
                    <span
                      className="inline-flex items-center gap-1.5"
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--accent-blue)",
                      }}
                    >
                      Read more
                      <ArrowRight size={13} />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-24" style={{ backgroundColor: "var(--navy-900)" }}>
          <div className="container">
            <div className="max-w-2xl">
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 700,
                  color: "var(--white)",
                  lineHeight: 1.2,
                  marginBottom: "1rem",
                }}
              >
                Start with a conversation
              </h2>
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 300,
                  color: "color-mix(in srgb, var(--white) 65%, transparent)",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                }}
              >
                A short call is usually enough to work out whether this is the right engagement, and what
                the first month would need to achieve.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <a href="/#contact" className="btn-primary" style={{ textDecoration: "none" }}>
                  <span>Send an enquiry</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 70%, transparent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
