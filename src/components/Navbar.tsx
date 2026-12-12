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
    <header className="sticky top-0 z-30 border-b border-[#e5e3dc] bg-[#f7f6f2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="relative" ref={menuRef}>
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                setLogoMenuOpen((prev) => !prev);
              }
            }}
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#111111] bg-[#111111] text-white transition group-hover:bg-blue-600 group-hover:border-blue-600">
              <span className="font-mono-tech text-xs font-bold tracking-tighter">W/</span>
            </div>
            <span className="text-base font-extrabold tracking-tight text-[#111111]">
              within
            </span>
          </Link>

          {/* Subtle little hovering site pop-up on landing logo click */}
          {logoMenuOpen && pathname === "/" && (
            <div className="animate-fade-slide-up absolute left-0 top-11 z-50 w-56 rounded-2xl border border-[#e5e3dc] bg-white p-2 shadow-xl">
              <div className="px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Compass className="h-3 w-3 text-blue-600" />
                Quick Jump
              </div>
              <Link
                href="/studio"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold text-[#111111] hover:bg-[#f7f6f2]"
              >
                <span>Jump to Main Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
              </Link>
              <button
                onClick={() => {
                  setLogoMenuOpen(false);
                  document
                    .getElementById("live-canvas")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium text-zinc-600 hover:bg-[#f7f6f2] hover:text-[#111111]"
              >
                <span>Discover Example</span>
                <span className="font-mono-tech text-[10px] text-zinc-400">↓</span>
              </button>
              <Link
                href="/talent"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-600 hover:bg-[#f7f6f2] hover:text-[#111111]"
              >
                <span>Talent Directory</span>
              </Link>
              <Link
                href="/gaps"
                onClick={() => setLogoMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-600 hover:bg-[#f7f6f2] hover:text-[#111111]"
              >
                <span>Skill Gaps &amp; ROI</span>
              </Link>
            </div>
          )}
        </div>

        <nav className="flex flex-wrap items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#111111] text-white"
                    : "text-zinc-600 hover:bg-white hover:text-[#111111]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                <span
                  className={`hidden font-mono-tech text-[10px] lg:inline ${
                    active ? "text-zinc-300" : "text-zinc-400"
                  }`}
                >
                  {item.persona}
                </span>
              </Link>
            );
          })}
          {pathname === "/" && (
            <Link
              href="/studio"
              className="ml-1 hidden items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
            >
              Open Studio <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
