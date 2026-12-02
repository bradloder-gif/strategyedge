/* ============================================================
   CONTACT — StrategyEdge Executive Edge Design
   CTA + contact form on dark navy background
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, Phone, Linkedin } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
const CONTACT_EMAIL = "brad.loder@strategyedge.com.au";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const CTA_BG = "/images/contact-bg.jpg";

function RevealEl({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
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

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", organisation: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [honey, setHoney] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          organisation: formData.organisation || "Not provided",
          message: formData.message,
          _replyto: formData.email,
          _subject: `Website enquiry from ${formData.name}`,
          _template: "table",
          _captcha: "false",
          _honey: honey,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || String(data.success) !== "true") {
        throw new Error(data?.message || `Form service responded ${res.status}`);
      }
      setSubmitted(true);
      trackEvent("Enquiry submitted");
      setFormData({ name: "", email: "", organisation: "", message: "" });
      setHoney("");
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      setErrorMsg("Sorry — your message couldn't be sent. Please email");
    } finally {
      setSending(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.875rem 1rem",
    backgroundColor: "color-mix(in srgb, var(--white) 7%, transparent)",
    border: "1px solid color-mix(in srgb, var(--white) 20%, transparent)",
    color: "var(--white)",
    fontFamily: "'Barlow', sans-serif",
    fontSize: "0.9rem",
    fontWeight: 300,
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "color-mix(in srgb, var(--white) 55%, transparent)",
    display: "block",
    marginBottom: "0.5rem",
  };

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32"
      style={{
        backgroundImage: `url(${CTA_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "8rem",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--navy-700) 97%, transparent) 0%, color-mix(in srgb, var(--navy-700) 92%, transparent) 100%)" }}
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: CTA copy */}
          <RevealEl>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ backgroundColor: "var(--accent-blue-light)" }} />
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.2em",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: "var(--accent-blue-bright)",
                }}
              >
                Get in Touch
              </span>
            </div>
            <h2
              className="mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                color: "var(--white)",
                lineHeight: 1.2,
              }}
            >
              Ready to sharpen your strategic edge?
            </h2>
            <p
              className="mb-10"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "1rem",
                fontWeight: 300,
                color: "color-mix(in srgb, var(--white) 65%, transparent)",
                lineHeight: 1.75,
              }}
            >
              Whether you're navigating a complex strategic challenge, evaluating an acquisition, or leading a transformation, StrategyEdge brings the experience and independence to help you succeed.
            </p>

            {/* Contact details */}
            <div className="space-y-4">
              <a
                href="mailto:brad.loder@strategyedge.com.au"
                className="flex items-center gap-4 group"
                style={{ textDecoration: "none" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--accent-blue)" }}
                >
                  <Mail size={16} color="currentColor" style={{ color: "var(--white)" }} />
                </div>
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 70%, transparent)",
                    transition: "color 0.2s",
                  }}
                  className="group-hover:text-white"
                >
                  brad.loder@strategyedge.com.au
                </span>
              </a>

              <a
                href="tel:+61404442395"
                className="flex items-center gap-4 group"
                style={{ textDecoration: "none" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--accent-blue)" }}
                >
                  <Phone size={16} color="currentColor" style={{ color: "var(--white)" }} />
                </div>
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 70%, transparent)",
                    transition: "color 0.2s",
                  }}
                  className="group-hover:text-white"
                >
                  +61 404 442 395
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/bradleyloder/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                style={{ textDecoration: "none" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--accent-blue)" }}
                >
                  <Linkedin size={16} color="currentColor" style={{ color: "var(--white)" }} />
                </div>
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 70%, transparent)",
                    transition: "color 0.2s",
                  }}
                  className="group-hover:text-white"
                >
                  Connect on LinkedIn
                </span>
              </a>
            </div>

            {/* Divider */}
            <div className="mt-12 pt-10" style={{ borderTop: "1px solid color-mix(in srgb, var(--white) 12%, transparent)" }}>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.125rem",
                  fontStyle: "italic",
                  color: "color-mix(in srgb, var(--white) 50%, transparent)",
                  lineHeight: 1.6,
                }}
              >
                "Brad combines consulting experience, with industry exposure to deliver practical and actionable recommendations."
              </p>
            </div>
          </RevealEl>

          {/* Right: Contact form */}
          <RevealEl delay={150}>
            {/* Persistent live region. It is mounted on first render and only its
                text changes on success, because a live region created at the same
                moment as its message is frequently not announced by screen readers. */}
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                padding: 0,
                margin: "-1px",
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            >
              {submitted
                ? "Thank you — your enquiry has been sent. We'll be in touch shortly."
                : ""}
            </p>
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center h-full text-center p-12"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--white) 5%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--white) 12%, transparent)",
                }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center mb-6"
                  style={{ backgroundColor: "var(--accent-blue)" }}
                >
                  <ArrowRight size={24} color="currentColor" style={{ color: "var(--white)" }} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--white)",
                    marginBottom: "0.75rem",
                  }}
                >
                  Thank you for reaching out
                </h3>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 60%, transparent)",
                    lineHeight: 1.7,
                  }}
                >
                  We'll be in touch shortly to discuss how StrategyEdge can help your organisation.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--white) 4%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--white) 10%, transparent)",
                  padding: "2.5rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "color-mix(in srgb, var(--white) 50%, transparent)",
                    marginBottom: "1.5rem",
                  }}
                >
                  Send an Enquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent-blue-light)")}
                      onBlur={(e) => (e.target.style.borderColor = "color-mix(in srgb, var(--white) 20%, transparent)")}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent-blue-light)")}
                      onBlur={(e) => (e.target.style.borderColor = "color-mix(in srgb, var(--white) 20%, transparent)")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-organisation" style={labelStyle}>Organisation</label>
                  <input
                    id="contact-organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company or organisation"
                    value={formData.organisation}
                    onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-blue-light)")}
                    onBlur={(e) => (e.target.style.borderColor = "color-mix(in srgb, var(--white) 20%, transparent)")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" style={labelStyle}>How Can We Help?</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Briefly describe your strategic challenge or enquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-blue-light)")}
                    onBlur={(e) => (e.target.style.borderColor = "color-mix(in srgb, var(--white) 20%, transparent)")}
                  />
                </div>

                {/* Honeypot — hidden from people, filled by spam bots */}
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                />

                {errorMsg && (
                  <p
                    id="contact-error"
                    role="alert"
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "0.85rem",
                      color: "var(--destructive-soft)",
                      lineHeight: 1.6,
                    }}
                  >
                    {errorMsg}{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "2px" }}
                    >
                      {CONTACT_EMAIL}
                    </a>{" "}
                    directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  aria-describedby={errorMsg ? "contact-error" : undefined}
                  className="btn-primary w-full justify-center"
                  style={{ marginTop: "0.5rem", opacity: sending ? 0.6 : 1 }}
                >
                  <span>{sending ? "Sending..." : "Send Enquiry"}</span>
                  <ArrowRight size={16} />
                </button>

                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 45%, transparent)",
                    lineHeight: 1.6,
                    marginTop: "0.75rem",
                  }}
                >
                  By sending this enquiry you agree to our{" "}
                  <a
                    href="#privacy"
                    style={{ color: "var(--accent-blue-bright)", textDecoration: "underline" }}
                  >
                    privacy statement
                  </a>
                  , which explains how your details are handled.
                </p>
              </form>
            )}
          </RevealEl>
        </div>
      </div>
    </section>
  );
}
