"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Users,
  BarChart3,
  UserCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Staffing Studio", persona: "Project Lead", icon: Briefcase },
  { href: "/talent", label: "Talent Directory", persona: "HR / L&D", icon: Users },
  { href: "/gaps", label: "Skill Gaps & ROI", persona: "Leadership", icon: BarChart3 },
  { href: "/my-passport", label: "My Skill Passport", persona: "Employee", icon: UserCheck },
  { href: "/metrics", label: "Metrics & Guardrails", persona: "Judges", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                TalentLens
              </span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 border border-indigo-200">
                Track 2 · Redteam
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Human Capital Exchange · Nimbus Retail
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                <span
                  className={`hidden rounded px-1.5 py-0.5 text-[10px] sm:inline-block ${
                    active
                      ? "bg-indigo-500 text-indigo-50"
                      : "bg-slate-100 text-slate-500"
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
