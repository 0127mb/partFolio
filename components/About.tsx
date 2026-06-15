"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "3+", label: "Years of Experience" },
  { value: "10+", label: "Projects Shipped" },
  { value: "2", label: "SaaS Products Built" },
  { value: "100%", label: "TypeScript" },
];

const principles = [
  {
    icon: "⬡",
    title: "Domain-Driven Design",
    desc: "I model complex business logic through aggregates, entities, and bounded contexts — keeping domain pure and infrastructure at the edges.",
  },
  {
    icon: "⟳",
    title: "CQRS Architecture",
    desc: "Command-Query Responsibility Segregation at the core of every serious backend I build — scalable, auditable, and easy to reason about.",
  },
  {
    icon: "⬒",
    title: "Clean Architecture",
    desc: "Dependency inversion, separation of concerns, and interface-based abstractions ensure long-term maintainability.",
  },
  {
    icon: "◈",
    title: "Performance-First",
    desc: "From database query optimization with TypeORM to SSR caching strategies in Next.js — every layer is tuned for production load.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: "120px 24px", position: "relative" }}
    >
      <div className="section-divider" style={{ marginBottom: 120 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          style={{ marginBottom: 72 }}
        >
          <p
            style={{
              fontSize: 11,
              color: "var(--accent-light)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: 16,
              fontFamily: "monospace",
            }}
          >
            01 / About
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              maxWidth: 600,
            }}
          >
            <span className="gradient-text">
              Backend engineer who thinks{" "}
            </span>
            <span className="accent-gradient-text">in systems.</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            marginBottom: 80,
          }}
          className="about-grid"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <p
              style={{
                fontSize: 16,
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              I&apos;m a Full-Stack TypeScript Engineer focused on building
              production-grade backend systems. My work centers on{" "}
              <span style={{ color: "var(--text-primary)" }}>NestJS</span>,{" "}
              <span style={{ color: "var(--text-primary)" }}>PostgreSQL</span>,
              and{" "}
              <span style={{ color: "var(--text-primary)" }}>
                CQRS architecture
              </span>{" "}
              — paired with{" "}
              <span style={{ color: "var(--text-primary)" }}>Next.js</span>{" "}
              for SSR-powered frontends.
            </p>
            <p
              style={{
                fontSize: 16,
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              Every system I build prioritizes maintainability and scalability.
              I implement Dockerized deployment pipelines, JWT-based auth with{" "}
              <span style={{ color: "var(--text-primary)" }}>
                Argon2 hashing
              </span>
              , and schema-driven database design using{" "}
              <span style={{ color: "var(--text-primary)" }}>TypeORM</span>.
            </p>
            <p
              style={{
                fontSize: 16,
                color: "var(--text-secondary)",
                lineHeight: 1.8,
              }}
            >
              I care deeply about code that future engineers can read, extend,
              and trust.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
                background: "var(--border)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--surface)",
                    padding: "28px 24px",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      marginBottom: 6,
                    }}
                    className="accent-gradient-text"
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--text-muted)",
                      lineHeight: 1.4,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Engineering principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          <p
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 28,
              fontFamily: "monospace",
            }}
          >
            Engineering Principles
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 1,
              background: "var(--border)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="principle-card"
                style={{
                  background: "var(--surface)",
                  padding: "28px 24px",
                  transition: "background 0.2s",
                  cursor: "default",
                }}
                whileHover={{ backgroundColor: "var(--surface-2)" } as never}
              >
                <div
                  style={{
                    fontSize: 22,
                    marginBottom: 14,
                    color: "var(--accent-light)",
                    fontFamily: "monospace",
                  }}
                >
                  {p.icon}
                </div>
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: 8,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
