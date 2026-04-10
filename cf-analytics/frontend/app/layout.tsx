import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "CFInsight — Codeforces Analytics Platform",
  description: "Deep data analytics and visualization of 97,000 Indian Codeforces users.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#030712] text-white antialiased overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
