"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  PlusCircle,
  ShieldAlert,
  FileCheck2,
  User,
  Pencil,
  Check,
} from "lucide-react";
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

  // HR / Lead inline editor state per employee card
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAvail, setEditAvail] = useState(50);
  const [editProject, setEditProject] = useState("");
  const [editReview, setEditReview] = useState("");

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

  async function handleSaveEdit(employeeId: string) {
    await fetch("/api/employees", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employeeId,
        availability_percent: editAvail,
        addProjectEvidence: editProject.trim() || undefined,
        addManagerReview: editReview.trim() || undefined,
      }),
    });
    setEditingId(null);
    setEditProject("");
    setEditReview("");
    await loadEmployees();
  }

  return (
    <div className="space-y-6 text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
            hr / lead directory
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Talent Directory &amp; Evidence Explorer
          </h1>
          <p className="text-sm text-zinc-400">
            Search skills using any alias (try{" "}
            <code className="rounded border border-zinc-700 bg-zinc-900 px-1 font-mono-tech text-xs text-zinc-200">
              ReactJS
            </code>
            ,{" "}
            <code className="rounded border border-zinc-700 bg-zinc-900 px-1 font-mono-tech text-xs text-zinc-200">
              ARIMA
            </code>
            , or{" "}
            <code className="rounded border border-zinc-700 bg-zinc-900 px-1 font-mono-tech text-xs text-zinc-200">
              PostgreSQL
            </code>
            ). HR &amp; Leads can update availability and log verified project or manager proof.
          </p>
        </div>

        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#111111] transition hover:bg-blue-500 hover:text-white"
        >
          <PlusCircle className="h-4 w-4" />
          Parse New CV / Work Summary
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAddEmployee}
          className="space-y-4 rounded-2xl border border-zinc-700 bg-[#0d1017]/95 p-5 backdrop-blur-xl"
        >
          <h2 className="text-sm font-bold text-white">
            Ingest Unstructured CV or Project History (Protected Attributes Automatically Redacted)
          </h2>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Employee Name (synthetic)"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
            <input
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Current Job Title"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
            <input
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              placeholder="Department"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={newAvail}
              onChange={(e) => setNewAvail(Number(e.target.value))}
              placeholder="Availability %"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <textarea
            rows={3}
            value={rawCv}
            onChange={(e) => setRawCv(e.target.value)}
            placeholder="Paste project descriptions, work summaries, or CV bullets (e.g., 'Automated store stock planning in Python using Prophet and Airflow')..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-lg border border-zinc-700 px-4 py-1.5 text-sm text-zinc-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-500"
            >
              {saving ? "Extracting..." : "Extract & Save Profile"}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-800 bg-[#0d1017]/90 p-3 backdrop-blur-xl">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by skill alias, title, department, or name..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/90 pl-9 pr-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        {query.trim() && normalizedQuerySkill.toLowerCase() !== query.trim().toLowerCase() && (
          <span className="rounded-full border border-blue-500/40 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">
            Normalized to: <strong>{normalizedQuerySkill}</strong>
          </span>
        )}
        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="rounded border-zinc-700 bg-zinc-900"
          />
          Available now (&gt;0%)
        </label>
        <span className="font-mono-tech text-xs font-medium text-zinc-400">
          Showing {filtered.length} of {employees.length}
        </span>
      </div>

      {/* Employee Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((emp) => {
          const isEditing = editingId === emp.id;
          return (
            <div
              key={emp.id}
              className="space-y-3 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl transition hover:border-zinc-600"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{emp.name}</h3>
                    <p className="text-xs text-zinc-400">
                      {emp.title} · {emp.department} · {emp.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono-tech text-xs font-semibold ${
                      emp.availability_percent === 0
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                        : emp.availability_percent >= 40
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {emp.availability_percent}% available
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (isEditing) {
                        setEditingId(null);
                      } else {
                        setEditingId(emp.id);
                        setEditAvail(emp.availability_percent);
                        setEditProject("");
                        setEditReview("");
                      }
                    }}
                    className="rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-blue-500 hover:text-white"
                    title="HR / Lead: Update availability or add verified work proof"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* HR / Lead Inline Update Panel */}
              {isEditing && (
                <div className="space-y-3 rounded-xl border border-blue-500/40 bg-zinc-900/90 p-3.5 text-xs">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-blue-300">
                    <span>HR / LEAD RECORD UPDATE</span>
                    <span>{editAvail}% availability</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={editAvail}
                    onChange={(e) => setEditAvail(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                  <input
                    value={editProject}
                    onChange={(e) => setEditProject(e.target.value)}
                    placeholder="Add shipped project evidence (1.0x weight)..."
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    value={editReview}
                    onChange={(e) => setEditReview(e.target.value)}
                    placeholder="Add manager endorsement note (0.8x weight)..."
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="rounded-lg border border-zinc-700 px-3 py-1 text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(emp.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1 font-semibold text-white hover:bg-blue-500"
                    >
                      <Check className="h-3.5 w-3.5" /> Save Update
                    </button>
                  </div>
                </div>
              )}

              {emp.guardrailFlags.length > 0 && (
                <div className="flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1.5 text-xs text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  {emp.guardrailFlags.join("; ")}
                </div>
              )}

              <div className="space-y-1.5">
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                  Evidence-Backed Skills ({emp.skills.length})
                </div>
                <div className="space-y-1.5">
                  {emp.skills.map((s, idx) => (
                    <div
                      key={`${s.skill}-${idx}`}
                      className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white">
                          {s.skill}{" "}
                          <span className="font-normal text-zinc-400">
                            ({s.levelLabel})
                          </span>
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                            s.sourceType === "project"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : s.sourceType === "certification"
                              ? "bg-sky-500/20 text-sky-300"
                              : s.sourceType === "manager_review"
                              ? "bg-violet-500/20 text-violet-300"
                              : "bg-zinc-800 text-zinc-300"
                          }`}
                        >
                          <FileCheck2 className="h-3 w-3" />
                          {s.sourceType.replace("_", " ")} ({s.sourceWeight}x)
                        </span>
                      </div>
                      <p className="mt-1 italic text-zinc-400">&ldquo;{s.excerpt}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
