"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, PlusCircle, ShieldAlert, FileCheck2, User } from "lucide-react";
import { EmployeeProfile } from "@/lib/types";
import { normalizeSkillName } from "@/lib/engine/taxonomy";

export default function TalentDirectoryPage() {
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [query, setQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const [newName, setNewName] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDept, setNewDept] = useState("Operations");
  const [newAvail, setNewAvail] = useState(50);
  const [rawCv, setRawCv] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadEmployees() {
    const res = await fetch("/api/employees");
    const data = await res.json();
    setEmployees(data.employees ?? []);
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  const normalizedQuerySkill = useMemo(() => {
    if (!query.trim()) return "";
    return normalizeSkillName(query);
  }, [query]);

  const filtered = useMemo(() => {
    return employees.filter((e) => {
      if (onlyAvailable && e.availability_percent <= 0) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      const normQ = normalizedQuerySkill.toLowerCase();
      return (
        e.name.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q) ||
        e.skills.some(
          (s) =>
            s.skill.toLowerCase().includes(q) ||
            s.skill.toLowerCase() === normQ ||
            s.rawTerm.toLowerCase().includes(q)
        )
      );
    });
  }, [employees, query, normalizedQuerySkill, onlyAvailable]);

  async function handleAddEmployee(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newTitle.trim()) return;
    setSaving(true);
    try {
      await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          title: newTitle,
          department: newDept,
          location: "Bhopal",
          availability_percent: newAvail,
          raw_cv_text: rawCv,
        }),
      });
      setNewName("");
      setNewTitle("");
      setRawCv("");
      setShowAdd(false);
      await loadEmployees();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            hr / l&amp;d directory
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Talent Directory &amp; Evidence Explorer
          </h1>
          <p className="text-sm text-zinc-600">
            Search skills using any alias (try{" "}
            <code className="rounded bg-white border border-[#e5e3dc] px-1 font-mono-tech text-xs">
              ReactJS
            </code>
            ,{" "}
            <code className="rounded bg-white border border-[#e5e3dc] px-1 font-mono-tech text-xs">
              ARIMA
            </code>
            , or{" "}
            <code className="rounded bg-white border border-[#e5e3dc] px-1 font-mono-tech text-xs">
              PostgreSQL
            </code>
            ). Project evidence weights{" "}
            <span className="font-mono-tech font-semibold text-[#111111]">1.0x</span> vs
            self-reports{" "}
            <span className="font-mono-tech font-semibold text-[#111111]">0.45x</span>.
          </p>
        </div>

        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <PlusCircle className="h-4 w-4" />
          Parse New CV / Work Summary
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAddEmployee}
          className="rounded-2xl border border-[#111111] bg-white p-5 space-y-4"
        >
          <h2 className="text-sm font-bold text-slate-900">
            Ingest Unstructured CV or Project History (Protected Attributes Automatically Redacted)
          </h2>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Employee Name (synthetic)"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Current Job Title"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              placeholder="Department"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={newAvail}
              onChange={(e) => setNewAvail(Number(e.target.value))}
              placeholder="Availability %"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <textarea
            rows={3}
            value={rawCv}
            onChange={(e) => setRawCv(e.target.value)}
            placeholder="Paste project descriptions, work summaries, or CV bullets (e.g., 'Automated store stock planning in Python using Prophet and Airflow')..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white"
            >
              {saving ? "Extracting..." : "Extract & Save Profile"}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by skill alias, title, department, or name..."
            className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
        {query.trim() && normalizedQuerySkill.toLowerCase() !== query.trim().toLowerCase() && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            Normalized to: <strong>{normalizedQuerySkill}</strong>
          </span>
        )}
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="rounded border-slate-300"
          />
          Available now (&gt;0%)
        </label>
        <span className="text-xs font-medium text-slate-500">
          Showing {filtered.length} of {employees.length}
        </span>
      </div>

      {/* Employee Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((emp) => (
          <div
            key={emp.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{emp.name}</h3>
                  <p className="text-xs text-slate-500">
                    {emp.title} · {emp.department} · {emp.location}
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  emp.availability_percent === 0
                    ? "bg-rose-100 text-rose-700"
                    : emp.availability_percent >= 40
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {emp.availability_percent}% available
              </span>
            </div>

            {emp.guardrailFlags.length > 0 && (
              <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-800">
                <ShieldAlert className="h-3.5 w-3.5" />
                {emp.guardrailFlags.join("; ")}
              </div>
            )}

            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Evidence-Backed Skills ({emp.skills.length})
              </div>
              <div className="space-y-1.5">
                {emp.skills.map((s, idx) => (
                  <div
                    key={`${s.skill}-${idx}`}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-800">
                        {s.skill}{" "}
                        <span className="font-normal text-slate-500">
                          ({s.levelLabel})
                        </span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          s.sourceType === "project"
                            ? "bg-emerald-100 text-emerald-800"
                            : s.sourceType === "certification"
                            ? "bg-sky-100 text-sky-800"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        <FileCheck2 className="h-3 w-3" />
                        {s.sourceType.replace("_", " ")} ({s.sourceWeight}x)
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600 italic">&ldquo;{s.excerpt}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
