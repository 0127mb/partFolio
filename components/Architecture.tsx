"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const layers = [
  {
    id: "client",
    label: "Client Layer",
    color: "#3b82f6",
    nodes: ["Next.js SSR", "React Components", "REST / Fetch"],
    description: "Server-side rendered frontend consuming the API, with hydrated React components for interactivity.",
  },
  {
    id: "api",
    label: "API Gateway",
    color: "#8b5cf6",
    nodes: ["NestJS Controllers", "Guards & Interceptors", "DTO Validation"],
    description: "Incoming requests pass through JWT guards, request validation pipes, and logging interceptors.",
  },
  {
    id: "cqrs",
    label: "CQRS Bus",
    color: "#a855f7",
    nodes: ["Command Bus", "Query Bus", "Event Bus"],
    description: "Commands mutate state; queries read state. Events propagate side effects asynchronously.",
    highlight: true,
  },
  {
    id: "domain",
    label: "Domain Layer",
    color: "#c084fc",
    nodes: ["Command Handlers", "Query Handlers", "Domain Events"],
    description: "Pure business logic lives here — no framework dependencies, no database calls. Fully testable.",
  },
  {
    id: "infra",
    label: "Infrastructure",
    color: "#10b981",
    nodes: ["TypeORM Repositories", "PostgreSQL", "Docker"],
    description: "Data persistence via TypeORM entities and migrations. Everything containerized with Docker.",
  },
];

const authFlow = [
  { step: "01", label: "POST /auth/login", detail: "Email + password in body" },
  { step: "02", label: "Argon2.verify()", detail: "Hash comparison, timing-safe" },
  { step: "03", label: "JWT.sign()", detail: "Access + refresh tokens issued" },
  { step: "04", label: "JwtGuard validates", detail: "Bearer token on protected routes" },
  { step: "05", label: "User context injected", detail: "@CurrentUser() decorator" },
];

export default function Architecture() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  return (
    <section
      id="architecture"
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
            04 / Architecture
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            <span className="gradient-text">System Design</span>
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "var(--text-muted)",
              marginTop: 12,
              maxWidth: 520,
              lineHeight: 1.7,
            }}
          >
            How I architect production backends — layered, event-driven, and
            independently deployable. Hover each layer to inspect.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
          className="arch-grid"
        >
          {/* CQRS Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: 28,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.06), transparent)",
                pointerEvents: "none",
              }}
            />

            <h3
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--text-secondary)",
                marginBottom: 24,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                fontFamily: "monospace",
              }}
            >
              CQRS Stack
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                position: "relative",
              }}
            >
              {/* Connector line */}
              <div
                style={{
                  position: "absolute",
                  left: 20,
                  top: 20,
                  bottom: 20,
                  width: 1,
                  background:
                    "linear-gradient(to bottom, rgba(124,58,237,0.4), rgba(16,185,129,0.4))",
                }}
              />

              {layers.map((layer, i) => (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  onMouseEnter={() => setActiveLayer(layer.id)}
                  onMouseLeave={() => setActiveLayer(null)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: "12px 14px",
                    borderRadius: 12,
                    cursor: "default",
                    background:
                      activeLayer === layer.id
                        ? `${layer.color}10`
                        : layer.highlight
                        ? "rgba(168,85,247,0.06)"
                        : "transparent",
                    border:
                      activeLayer === layer.id
                        ? `1px solid ${layer.color}30`
                        : layer.highlight
                        ? "1px solid rgba(168,85,247,0.15)"
                        : "1px solid transparent",
                    transition: "all 0.2s",
                    position: "relative",
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: layer.color,
                      boxShadow:
                        activeLayer === layer.id
                          ? `0 0 12px ${layer.color}`
                          : "none",
                      flexShrink: 0,
                      marginTop: 3,
                      transition: "box-shadow 0.2s",
                      zIndex: 1,
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: layer.color,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {layer.label}
                      </span>
                      {layer.highlight && (
                        <span
                          style={{
                            fontSize: 10,
                            color: "#a855f7",
                            background: "rgba(168,85,247,0.15)",
                            border: "1px solid rgba(168,85,247,0.3)",
                            borderRadius: 4,
                            padding: "1px 6px",
                            fontFamily: "monospace",
                          }}
                        >
                          core
                        </span>
                      )}
                    </div>

                    <div
                      style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}
                    >
                      {layer.nodes.map((node) => (
                        <span
                          key={node}
                          style={{
                            fontSize: 10,
                            color: "var(--text-muted)",
                            border: "1px solid var(--border)",
                            borderRadius: 4,
                            padding: "1px 7px",
                            fontFamily: "monospace",
                            background: "var(--surface-2)",
                          }}
                        >
                          {node}
                        </span>
                      ))}
                    </div>

                    {activeLayer === layer.id && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                          fontSize: 11,
                          color: "var(--text-muted)",
                          lineHeight: 1.6,
                          marginTop: 4,
                        }}
                      >
                        {layer.description}
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Auth Flow */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {/* JWT Auth Flow */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 20,
                padding: 28,
                flex: 1,
              }}
            >
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  marginBottom: 24,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  fontFamily: "monospace",
                }}
              >
                JWT Auth Flow
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {authFlow.map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: 10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.07 }}
                    style={{
                      display: "flex",
                      gap: 14,
                      paddingBottom: i < authFlow.length - 1 ? 0 : 0,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 0,
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: "var(--surface-2)",
                          border: "1px solid var(--border-light)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 9,
                          fontFamily: "monospace",
                          color: "var(--accent-light)",
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {item.step}
                      </div>
                      {i < authFlow.length - 1 && (
                        <div
                          style={{
                            width: 1,
                            height: 28,
                            background: "var(--border)",
                          }}
                        />
                      )}
                    </div>
                    <div style={{ paddingBottom: i < authFlow.length - 1 ? 12 : 0, paddingTop: 4 }}>
                      <p
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          fontFamily: "monospace",
                          marginBottom: 2,
                        }}
                      >
                        {item.label}
                      </p>
                      <p
                        style={{
                          fontSize: 11,
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Docker topology card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 20,
                padding: 24,
              }}
            >
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  marginBottom: 16,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  fontFamily: "monospace",
                }}
              >
                Docker Compose Topology
              </h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 8,
                }}
              >
                {[
                  { name: "nestjs-app", port: ":3000", color: "#8b5cf6" },
                  { name: "postgres-db", port: ":5432", color: "#3b82f6" },
                  { name: "nginx-proxy", port: ":80", color: "#10b981" },
                ].map((svc) => (
                  <div
                    key={svc.name}
                    style={{
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                      borderRadius: 10,
                      padding: "12px 10px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: svc.color,
                        margin: "0 auto 8px",
                        boxShadow: `0 0 8px ${svc.color}`,
                      }}
                    />
                    <p
                      style={{
                        fontSize: 10,
                        fontFamily: "monospace",
                        color: "var(--text-secondary)",
                        marginBottom: 2,
                        wordBreak: "break-all",
                      }}
                    >
                      {svc.name}
                    </p>
                    <p
                      style={{
                        fontSize: 10,
                        fontFamily: "monospace",
                        color: svc.color,
                      }}
                    >
                      {svc.port}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .arch-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
