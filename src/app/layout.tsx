import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MathProof AI — Step-by-Step Maths Evaluation",
  description: "Grade AI maths answers step-by-step. Find the first wrong step. By Natashia Medley, PhD Computer Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}