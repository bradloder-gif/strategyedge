/* ============================================================
   LEAD GENERATION — StrategyEdge Executive Edge Design
   Strategy Framework download section with email capture
   Navy background with accent blue CTA
   ============================================================ */

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function LeadGeneration() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submitMutation = trpc.leads.submitForm.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setName("");
        setSubmitted(false);
      }, 3000);
    },
    onError: (err) => {
      setError(err.message || "Failed to submit. Please try again.");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    setError("");
    await submitMutation.mutateAsync({
      name,
      email,
    });
  };

  return (
    <section
      style={{
        backgroundColor: "var(--navy-800)",
        paddingTop: "4rem",
        paddingBottom: "4rem",
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: CTA Copy */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: "var(--white)",
                lineHeight: 1.2,
                marginBottom: "1rem",
              }}
            >
              Get Our Strategy Framework
            </h3>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "1rem",
                fontWeight: 300,
                color: "color-mix(in srgb, var(--white) 75%, transparent)",
                lineHeight: 1.8,
                marginBottom: "2rem",
                maxWidth: "28rem",
              }}
            >
              Download our proven framework for developing high-impact corporate strategy. Learn the approach we use with leading organisations to identify opportunities, structure initiatives, and drive measurable value creation.
            </p>

            {/* Key benefits */}
            <ul className="space-y-3 mb-8">
              {[
                "Strategic assessment framework",
                "Opportunity identification process",
                "Implementation roadmap template",
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    style={{ color: "var(--accent-blue-light)", marginTop: "0.25rem", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "0.9375rem",
                      fontWeight: 300,
                      color: "color-mix(in srgb, var(--white) 70%, transparent)",
                    }}
                  >
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Email Capture Form */}
          <div
            style={{
              backgroundColor: "color-mix(in srgb, var(--white) 5%, transparent)",
              padding: "2.5rem",
              borderRadius: "0.65rem",
              border: "1px solid color-mix(in srgb, var(--white) 10%, transparent)",
              backdropFilter: "blur(10px)",
            }}
          >
            {!submitted ? (
              <>
                <h4
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--accent-blue-light)",
                    marginBottom: "1.5rem",
                  }}
                >
                  Download Now
                </h4>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: "0.9375rem",
                        fontWeight: 300,
                        backgroundColor: "color-mix(in srgb, var(--white) 8%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--white) 15%, transparent)",
                        borderRadius: "0.5rem",
                        color: "var(--white)",
                        transition: "all 0.2s",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--white) 12%, transparent)";
                        e.currentTarget.style.borderColor = "color-mix(in srgb, var(--white) 25%, transparent)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--white) 8%, transparent)";
                        e.currentTarget.style.borderColor = "color-mix(in srgb, var(--white) 15%, transparent)";
                      }}
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: "0.9375rem",
                        fontWeight: 300,
                        backgroundColor: "color-mix(in srgb, var(--white) 8%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--white) 15%, transparent)",
                        borderRadius: "0.5rem",
                        color: "var(--white)",
                        transition: "all 0.2s",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--white) 12%, transparent)";
                        e.currentTarget.style.borderColor = "color-mix(in srgb, var(--white) 25%, transparent)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--white) 8%, transparent)";
                        e.currentTarget.style.borderColor = "color-mix(in srgb, var(--white) 15%, transparent)";
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  {error && (
                    <div
                      style={{
                        padding: "0.75rem",
                        backgroundColor: "color-mix(in srgb, var(--red-600) 10%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--red-600) 30%, transparent)",
                        borderRadius: "0.5rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: "0.875rem",
                          color: "rgb(254, 202, 202)",
                        }}
                      >
                        {error}
                      </p>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitMutation.isPending || !email || !name}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1.5rem",
                      marginTop: "1.5rem",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      backgroundColor: submitMutation.isPending ? "var(--accent-blue-70)" : "var(--accent-blue)",
                      color: "var(--white)",
                      border: "none",
                      borderRadius: "0.5rem",
                      cursor: submitMutation.isPending ? "not-allowed" : "pointer",
                      transition: "all 0.3s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      opacity: submitMutation.isPending ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => {
                      if (!submitMutation.isPending) {
                        e.currentTarget.style.backgroundColor = "var(--accent-blue-light)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!submitMutation.isPending) {
                        e.currentTarget.style.backgroundColor = "var(--accent-blue)";
                        e.currentTarget.style.transform = "translateY(0)";
                      }
                    }}
                  >
                    {submitMutation.isPending ? (
                      <>
                        <span
                          style={{
                            display: "inline-block",
                            width: "14px",
                            height: "14px",
                            borderRadius: "50%",
                            border: "2px solid color-mix(in srgb, var(--white) 30%, transparent)",
                            borderTopColor: "var(--white)",
                            animation: "spin 0.8s linear infinite",
                          }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Download Framework
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>

                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 40%, transparent)",
                    marginTop: "1rem",
                    textAlign: "center",
                  }}
                >
                  We respect your privacy. No spam, ever.
                </p>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="mb-4 flex justify-center">
                  <CheckCircle2 size={48} style={{ color: "var(--accent-blue-light)" }} />
                </div>
                <h4
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--white)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Thank you!
                </h4>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "0.9375rem",
                    fontWeight: 300,
                    color: "color-mix(in srgb, var(--white) 70%, transparent)",
                  }}
                >
                  Check your email for the Strategy Framework.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
