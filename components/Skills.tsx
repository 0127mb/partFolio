"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    label: "Backend",
    color: "#8b5cf6",
    dimColor: "rgba(139,92,246,0.1)",
    skills: [
      { name: "NestJS", level: 95, note: "Primary framework" },
      { name: "TypeScript", level: 98, note: "Daily driver" },
      { name: "PostgreSQL", level: 88, note: "Production DB" },
      { name: "TypeORM", level: 90, note: "Schema & queries" },
      { name: "JWT + Argon2", level: 92, note: "Auth & security" },
      { name: "CQRS Pattern", level: 85, note: "Architecture" },
      { name: "REST APIs", level: 95, note: "API design" },
      { name: "GraphQL", level: 72, note: "Query language" },
    ],
  },
  {
    label: "Frontend",
    color: "#3b82f6",
    dimColor: "rgba(59,130,246,0.1)",
    skills: [
      { name: "Next.js", level: 90, note: "SSR / App Router" },
      { name: "React", level: 92, note: "Component patterns" },
      { name: "Tailwind CSS", level: 88, note: "Styling" },
      { name: "Framer Motion", level: 78, note: "Animations" },
      { name: "TypeScript (React)", level: 95, note: "Type-safe UI" },
      { name: "Zustand / Context", level: 80, note: "State management" },
    ],
  },
  {
    label: "DevOps & Tooling",
    color: "#10b981",
    dimColor: "rgba(16,185,129,0.1)",
    skills: [
      { name: "Docker", level: 85, note: "Containerization" },
      { name: "Docker Compose", level: 88, note: "Multi-service" },
      { name: "Vercel", level: 90, note: "Deployment" },
      { name: "Git / GitHub", level: 95, note: "Version control" },
      { name: "CI / CD", level: 75, note: "GitHub Actions" },
      { name: "Linux / Bash", level: 72, note: "Server management" },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ padding: "120px 24px", position: "relative" }}
    >
      <div className="section-divider" style={{ marginBottom: 120 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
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
            02 / Skills
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            <span className="gradient-text">Technical Arsenal</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 20,
          }}
        >
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + gi * 0.12,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 28,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 1,
                  background: `linear-gradient(90deg, ${group.color}, transparent)`,
                }}
              />

              {/* Group header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 28,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: group.color,
                    background: group.dimColor,
                    border: `1px solid ${group.color}30`,
                    borderRadius: 6,
                    padding: "4px 10px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontFamily: "monospace",
                  }}
                >
                  {group.label}
                </span>
              </div>

              {/* Skills list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 7,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            color: "var(--text-primary)",
                          }}
                        >
                          {skill.name}
                        </span>
                        <span
                          style={{
                            fontSize: 10,
                            color: "var(--text-muted)",
                            fontFamily: "monospace",
                          }}
                        >
                          {skill.note}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: group.color,
                          fontFamily: "monospace",
                          fontWeight: 600,
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 3,
                        background: "var(--border)",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.3 + gi * 0.1 + si * 0.04,
                          ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                        }}
                        style={{
                          height: "100%",
                          background: `linear-gradient(90deg, ${group.color}99, ${group.color})`,
                          borderRadius: 999,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
