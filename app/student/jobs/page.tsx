"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Opportunity {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: "JOB" | "INTERNSHIP";
  salary?: string;
  description?: string;
  skills?: string[];
  link?: string;
}

export default function StudentJobsPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<"ALL" | "JOB" | "INTERNSHIP">("ALL");
  const [search, setSearch] = useState("");
  const [applyingId, setApplyingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadOpportunities() {
      try {
        const res = await fetch("/api/opportunity");
        const data = await res.json();
        if (data.success && data.opportunities) {
          setOpportunities(data.opportunities);
        }
      } catch (err) {
        console.error("Failed to load jobs", err);
      } finally {
        setLoading(false);
      }
    }

    loadOpportunities();
  }, []);

  const handleApply = async (item: Opportunity) => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      alert("Please login as a student to apply.");
      return;
    }

    let user;
    try {
      user = JSON.parse(savedUser);
    } catch (e) {
      alert("Please log in again.");
      return;
    }

    setApplyingId(item._id);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: item._id,
          studentId: user.id || user._id || "student_id",
          studentName: user.name || "Student",
          studentEmail: user.email,
          skills: user.skills || (item.skills ? item.skills.join(", ") : "General"),
          jobTitle: item.title,
          company: item.company,
          jobType: item.type,
        }),
      });

      // Unexpected token HTML Error నివారించడానికి text గా రీడ్ చేయడం
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        throw new Error("Server error or Route not found (/api/applications).");
      }

      if (!res.ok || !data.success) {
        alert(data.message || "Failed to submit application.");
        return;
      }

      alert(`🎉 Successfully applied for ${item.title} at ${item.company}!`);
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setApplyingId(null);
    }
  };

  const filtered = opportunities.filter((item) => {
    const matchType = filterType === "ALL" || item.type === filterType;
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      (item.location && item.location.toLowerCase().includes(search.toLowerCase()));
    return matchType && matchSearch;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            CareerConnect
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/student/dashboard"
              className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Dashboard
            </Link>
            <Link
              href="/student/applications"
              className="rounded-lg bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
            >
              My Applications
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Explore Opportunities</h1>
            <p className="mt-1 text-slate-600">
              Browse full-time jobs and internships curated for you.
            </p>
          </div>

          <div className="flex gap-2">
            {(["ALL", "JOB", "INTERNSHIP"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  filterType === t
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t === "ALL" ? "All Openings" : t === "JOB" ? "Full-Time Jobs" : "Internships"}
              </button>
            ))}
          </div>
        </div>

        {/* Search input */}
        <div className="mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, company name, or location..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
            Loading opportunities...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-slate-500">No opportunities found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.type === "JOB"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {item.type}
                      </span>
                      <h2 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h2>
                      <p className="font-medium text-slate-700">{item.company}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span>📍 {item.location || "Remote / Hybrid"}</span>
                    {item.salary && <span>💰 {item.salary}</span>}
                  </div>

                  {item.description && (
                    <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                      {item.description}
                    </p>
                  )}

                  {item.skills && item.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    onClick={() => handleApply(item)}
                    disabled={applyingId === item._id}
                    className="w-full rounded-xl bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {applyingId === item._id ? "Submitting..." : "Apply Now"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}