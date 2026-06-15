"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{
        borderTop: "1px solid var(--border)",
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p
          style={{
            fontSize: 13,
            color: "var(--text-muted)",
            fontFamily: "monospace",
          }}
        >
          © {year} Muhammad Jamoliddinov
        </p>

        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <span
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              fontFamily: "monospace",
            }}
          >
            Built with Next.js + Framer Motion
          </span>
          <div
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#10b981",
                boxShadow: "0 0 6px #10b981",
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: "#10b981",
                fontFamily: "monospace",
              }}
            >
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
