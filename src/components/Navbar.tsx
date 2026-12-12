"use client";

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

  return (
    <header className="sticky top-0 z-30 border-b border-[#e5e3dc] bg-[#f7f6f2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("within:easter-egg"));
            }
          }}
          title={pathname === "/" ? "Click for a hidden talent mini-game" : "Within Home"}
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#111111] bg-[#111111] text-white transition group-hover:scale-105 group-hover:bg-blue-600 group-hover:border-blue-600">
            <span className="font-mono-tech text-xs font-bold tracking-tighter">W/</span>
          </div>
          <span className="text-base font-extrabold tracking-tight text-[#111111]">
            within
          </span>
        </Link>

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
              Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
