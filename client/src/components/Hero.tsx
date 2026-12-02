/* ============================================================
   HERO — StrategyEdge Executive Edge Design
   Full-viewport hero with diagonal clip-path bottom edge
   Dark background → white text (high contrast)
   ============================================================ */

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_BG = "/images/contact-bg.jpg";

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${HERO_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        clipPath: "polygon(0 0, 100% 0, 100% 94%, 0 100%)",
        marginBottom: "-4rem",
        paddingBottom: "8rem",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, color-mix(in srgb, var(--navy-700) 88%, transparent) 0%, color-mix(in srgb, var(--navy-700) 70%, transparent) 50%, color-mix(in srgb, var(--navy-700) 55%, transparent) 100%)",
        }}
      />

      {/* Accent corner square (brand motif from PPT) */}
      <div
        className="absolute top-0 right-0 w-16 h-16"
        style={{ backgroundColor: "var(--navy-800)", opacity: 0.9 }}
      />

      <div className="container relative z-10 pt-24">
        <div className="max-w-3xl">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px" style={{ backgroundColor: "var(--accent-blue-light)" }} />
            <span
              className="section-label"
              style={{ color: "var(--accent-blue-bright)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.2em", fontSize: "0.7rem" }}
            >
              Consulting · Advisory
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white mb-6 leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            High-Impact Strategy
            <br />
            <em style={{ color: "var(--accent-blue-bright)", fontStyle: "italic" }}>Delivering Real Value.</em>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-white/75 mb-10 max-w-xl"
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: "1.125rem",
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            Combining 20+ years of consulting expertise with deep industry experience to deliver practical, actionable recommendations that drive real results.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary"
            >
              <span>Engage with Us</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => document.querySelector("#profile")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline-white"
            >
              <span>View Profile</span>
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap gap-8 mt-16 pt-10"
            style={{ borderTop: "1px solid color-mix(in srgb, var(--white) 15%, transparent)" }}
          >
            {[
              { value: "20+", label: "Years Experience" },
              { value: "50+", label: "Acquisitions Delivered" },
              { value: "40+", label: "Market Reviews" },
              { value: "15+", label: "Industry Sectors" },
              { value: "100+", label: "Projects Delivered" },
              { value: "$700m+", label: "Value Creation" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-white font-display"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-white/50 mt-1"
                  style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        onClick={scrollToAbout}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
        style={{ background: "none", border: "none" }}
      >
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
