import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Jamoliddinov — Full-Stack TypeScript Engineer",
  description:
    "Senior Full-Stack TypeScript Engineer specializing in NestJS, PostgreSQL, CQRS architecture, and Next.js SSR applications.",
  keywords: [
    "Full-Stack Engineer",
    "TypeScript",
    "NestJS",
    "Next.js",
    "PostgreSQL",
    "CQRS",
    "Docker",
  ],
  authors: [{ name: "Muhammad Jamoliddinov" }],
  openGraph: {
    title: "Muhammad Jamoliddinov — Full-Stack TypeScript Engineer",
    description:
      "Senior Full-Stack TypeScript Engineer specializing in NestJS, PostgreSQL, CQRS architecture, and Next.js SSR applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
