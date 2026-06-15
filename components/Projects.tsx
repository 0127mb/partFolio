"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: "cardinar-full",
    tag: "SaaS Application",
    tagColor: "#8b5cf6",
    tagBg: "rgba(139,92,246,0.1)",
    name: "CardinarFull",
    description:
      "A full-stack SaaS-like platform built from the ground up with production-ready architecture. Features a robust NestJS backend with JWT authentication, PostgreSQL persistence, and a Next.js SSR frontend deployed on Vercel.",
    highlights: [
      "Multi-tenant data model with TypeORM relations",
      "JWT access + refresh token rotation with Argon2 hashing",
      "Dockerized backend with docker-compose orchestration",
      "SSR-optimized Next.js frontend with App Router",
      "RESTful API with Swagger documentation",
    ],
    backend: ["NestJS", "PostgreSQL", "TypeORM", "JWT", "Argon2", "Docker"],
    frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Deployed",
    statusColor: "#10b981",
    liveUrl: "https://cardinar-full.vercel.app/",
    githubUrl: "https://github.com/0127mb",
    accent: "#8b5cf6",
  },
  {
    id: "cardinar-admin",
    tag: "Admin Dashboard",
    tagColor: "#3b82f6",
    tagBg: "rgba(59,130,246,0.1)",
    name: "CardinarAdmin",
    description:
      "A sophisticated admin dashboard system for user and data management. Implements role-based access control (RBAC) with fine-grained permissions, real-time data tables, and audit logging for all administrative actions.",
    highlights: [
      "Role-Based Access Control (RBAC) with guard decorators",
      "Admin, Manager, Viewer permission hierarchy",
      "Data tables with sort, filter, and pagination",
      "Audit log for all user actions",
      "Bulk operations with optimistic UI updates",
    ],
    backend: ["NestJS", "PostgreSQL", "TypeORM", "RBAC Guards"],
    frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Deployed",
    statusColor: "#10b981",
    liveUrl: "https://cardinar-admin.vercel.app/",
    githubUrl: "https://github.com/0127mb",
    accent: "#3b82f6",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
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
            03 / Projects
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            <span className="gradient-text">Production Projects</span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.1 + index * 0.15,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--surface)",
        border: `1px solid ${hovered ? project.accent + "40" : "var(--border)"}`,
        borderRadius: 20,
        overflow: "hidden",
        transition: "border-color 0.3s ease",
        position: "relative",
      }}
    >
      {/* Glow effect on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${project.accent}08, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s",
          pointerEvents: "none",
        }}
      />

      {/* Top accent line */}
      <div
        style={{
          height: 1,
          background: `linear-gradient(90deg, ${project.accent}, ${project.accent}00)`,
          opacity: hovered ? 1 : 0.3,
          transition: "opacity 0.3s",
        }}
      />

      <div
        style={{
          padding: "36px 40px",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 40,
          position: "relative",
        }}
        className="project-grid"
      >
        {/* Left: content */}
        <div>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: project.tagColor,
                background: project.tagBg,
                border: `1px solid ${project.tagColor}30`,
                borderRadius: 6,
                padding: "3px 10px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontFamily: "monospace",
              }}
            >
              {project.tag}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                color: project.statusColor,
                fontFamily: "monospace",
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: project.statusColor,
                  boxShadow: `0 0 6px ${project.statusColor}`,
                  display: "inline-block",
                }}
              />
              {project.status}
            </span>
          </div>

          <h3
            style={{
              fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: 16,
            }}
          >
            {project.name}
          </h3>

          <p
            style={{
              fontSize: 14,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: 580,
              marginBottom: 24,
            }}
          >
            {project.description}
          </p>

          {/* Highlights */}
          <ul style={{ marginBottom: 28, listStyle: "none" }}>
            {project.highlights.map((h, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  fontSize: 13,
                  color: "var(--text-muted)",
                  marginBottom: 8,
                  lineHeight: 1.5,
                }}
              >
                <span
                  style={{
                    color: project.accent,
                    fontFamily: "monospace",
                    marginTop: 1,
                    flexShrink: 0,
                  }}
                >
                  ▸
                </span>
                {h}
              </li>
            ))}
          </ul>

          {/* Tech stacks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TechRow label="Backend" techs={project.backend} color={project.accent} />
            <TechRow label="Frontend" techs={project.frontend} color={project.accent} />
          </div>
        </div>

        {/* Right: CTA buttons */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            justifyContent: "flex-start",
            paddingTop: 4,
            minWidth: 140,
          }}
          className="project-actions"
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "10px 18px",
                background: project.accent,
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 500,
                color: "#fff",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.85")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
            >
              Live Demo
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" />
              </svg>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 18px",
              background: "transparent",
              border: "1px solid var(--border-light)",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 500,
              color: "var(--text-secondary)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--text-muted)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .project-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .project-actions { flex-direction: row !important; padding-top: 0 !important; }
        }
      `}</style>
    </motion.div>
  );
}

function TechRow({ label, techs, color }: { label: string; techs: string[]; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <span
        style={{
          fontSize: 10,
          color: "var(--text-muted)",
          fontFamily: "monospace",
          width: 52,
          flexShrink: 0,
          letterSpacing: "0.04em",
        }}
      >
        {label}:
      </span>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {techs.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 11,
              color: "var(--text-secondary)",
              border: "1px solid var(--border)",
              borderRadius: 5,
              padding: "2px 8px",
              fontFamily: "monospace",
              background: "var(--surface-2)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
