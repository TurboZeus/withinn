import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SkillConstellationCanvas } from "@/components/SkillConstellationCanvas";

export const metadata: Metadata = {
  title: "Withinn — Human Capital Exchange · HackNova 2026",
  description:
    "Discover hidden skills inside your company before hiring outside. Evidence-backed matching, availability gating, and Train/Move/Hire intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#06070a] text-zinc-100 antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[#06070a]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(124,58,237,0.12),transparent_50%)]" />
        </div>
        <SkillConstellationCanvas />
        <Navbar />
        <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
