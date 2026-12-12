"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Users,
  BarChart3,
  UserCheck,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Compass,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", persona: "Intro", icon: Layers },
  { href: "/studio", label: "Staffing Studio", persona: "Lead", icon: Briefcase },
  { href: "/talent", label: "Directory", persona: "HR", icon: Users },
  { href: "/gaps", label: "Gaps & ROI", persona: "Exec", icon: BarChart3 },
  { href: "/my-passport", label: "Passport", persona: "Staff", icon: UserCheck },
  { href: "/metrics", label: "Metrics", persona: "Audit", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLogoMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!logoMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setLogoMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onOutside);
    return () => window.removeEventListener("mousedown", onOutside);
  }, [logoMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300 ${
        isLanding
          ? "border-zinc-800/80 bg-[#06070a]/75 text-white"
          : "border-[#e5e3dc] bg-[#f7f6f2]/90 text-[#111111]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="relative" ref={menuRef}>
          <Link
            href="/"
            onClick={(e) => {
              if (isLanding) {
                e.preventDefault();
                setLogoMenuOpen((prev) => !prev);
              }
            }}
            className="group flex items-center gap-2.5"
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                isLanding
                  ? "border-zinc-700 bg-white text-[#111111] group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white"
                  : "border-[#111111] bg-[#111111] text-white group-hover:border-blue-600 group-hover:bg-blue-600"
              }`}
            >
              <span className="font-mono-tech text-xs font-bold tracking-tighter">W/</span>
            </div>
            <span
              className={`text-base font-extrabold tracking-tight ${
                isLanding ? "text-white" : "text-[#111111]"
              }`}
            >
              withinn
            </span>
          </Link>

          {/* Subtle hovering quick-jump pop-up on landing logo click */}
          {logoMenuOpen && isLanding && (
            <div className="animate-fade-slide-up absolute left-0 top-11 z-50 w-56 rounded-2xl border border-zinc-800 bg-[#101218]/95 p-2 text-white shadow-2xl backdrop-blur-xl">
              <div className="px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Compass className="h-3 w-3 text-blue-400" />
                Quick Jump
              </div>
              <Link
                href="/studio"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold text-white hover:bg-zinc-800/80"
              >
                <span>Jump to Main Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" />
              </Link>
              <button
                onClick={() => {
                  setLogoMenuOpen(false);
                  document
                    .getElementById("live-canvas")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
              >
                <span>Discover Example</span>
                <span className="font-mono-tech text-[10px] text-zinc-500">↓</span>
              </button>
              <Link
                href="/talent"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
              >
                <span>Talent Directory</span>
              </Link>
              <Link
                href="/gaps"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800/80 hover:text-white"
              >
                <span>Skill Gaps &amp; ROI</span>
              </Link>
            </div>
          )}
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? isLanding
                      ? "bg-white text-[#111111]"
                      : "bg-[#111111] text-white"
                    : isLanding
                    ? "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    : "text-zinc-600 hover:bg-white hover:text-[#111111]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                <span
                  className={`hidden font-mono-tech text-[10px] lg:inline ${
                    active
                      ? isLanding
                        ? "text-zinc-600"
                        : "text-zinc-300"
                      : "text-zinc-500"
                  }`}
                >
                  {item.persona}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
