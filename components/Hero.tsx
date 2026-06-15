"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid background */}
      <div
        className="grid-bg"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 760,
          width: "100%",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Status badge */}
        <motion.div {...fadeUp(0.1)} style={{ marginBottom: 32 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: 999,
              padding: "6px 14px",
              fontSize: 12,
              color: "#10b981",
              fontWeight: 500,
              letterSpacing: "0.04em",
            }}
          >
            <span className="glow-dot" />
            Available for new opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: 20,
          }}
        >
          <span className="gradient-text">Muhammad</span>
          <br />
          <span className="gradient-text">Jamoliddinov</span>
        </motion.h1>

        {/* Title */}
        <motion.div {...fadeUp(0.35)} style={{ marginBottom: 24 }}>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
              color: "var(--text-secondary)",
              letterSpacing: "-0.01em",
              fontWeight: 400,
            }}
          >
            Full-Stack{" "}
            <span className="accent-gradient-text" style={{ fontWeight: 600 }}>
              TypeScript Engineer
            </span>
          </p>
        </motion.div>

        {/* Sub-description */}
        <motion.p
          {...fadeUp(0.45)}
          style={{
            fontSize: "clamp(0.9rem, 1.8vw, 1rem)",
            color: "var(--text-muted)",
            lineHeight: 1.7,
            maxWidth: 540,
            margin: "0 auto 40px",
          }}
        >
          Crafting scalable backend systems with{" "}
          <span style={{ color: "var(--text-secondary)" }}>NestJS</span> &{" "}
          <span style={{ color: "var(--text-secondary)" }}>CQRS</span>, and
          high-performance frontends with{" "}
          <span style={{ color: "var(--text-secondary)" }}>Next.js</span>.
          Obsessed with clean architecture and developer experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeUp(0.55)}
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <HeroButton
            href="#projects"
            primary
            label="View Projects"
          />
          <HeroButton
            href="#contact"
            label="Get in Touch"
          />
          <HeroButton
            href="https://github.com/0127mb"
            label="GitHub"
            external
          />
        </motion.div>

        {/* Tech badges */}
        <motion.div
          {...fadeUp(0.7)}
          style={{
            marginTop: 64,
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            "NestJS",
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "TypeORM",
            "Docker",
            "CQRS",
            "JWT",
          ].map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: 11,
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "4px 10px",
                background: "var(--surface)",
                fontFamily: "monospace",
                letterSpacing: "0.02em",
              }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 40,
            background:
              "linear-gradient(to bottom, var(--border-light), transparent)",
            borderRadius: 1,
          }}
        />
      </motion.div>
    </section>
  );
}

function HeroButton({
  href,
  label,
  primary = false,
  external = false,
}: {
  href: string;
  label: string;
  primary?: boolean;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "10px 22px",
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 500,
        textDecoration: "none",
        transition: "opacity 0.2s",
        cursor: "pointer",
        ...(primary
          ? {
              background: "var(--text-primary)",
              color: "var(--background)",
            }
          : {
              background: "transparent",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-light)",
            }),
      }}
    >
      {label}
      {external && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" />
        </svg>
      )}
    </motion.a>
  );
}
