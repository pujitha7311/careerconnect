"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EmployerDashboardPage() {
  const router = useRouter();

  const [employer, setEmployer] = useState({
    name: "",
    companyName: "",
    email: "",
  });

  const [stats, setStats] = useState({
    activeJobs: 0,
    internships: 0,
    applications: 0,
  });

  useEffect(() => {
    // 1. సరికొత్త లాగిన్ డేటాను చదవడం
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/login?role=employer");
      return;
    }

    try {
      const parsed = JSON.parse(savedUser);
      // మీరు ఇచ్చిన కంపెనీ పేరు ప్రాధాన్యతగా తీసుకోవడం
      const displayCompanyName = parsed.companyName || parsed.name || "Your Company";
      setEmployer({
        name: parsed.name || "Recruiter",
        companyName: displayCompanyName,
        email: parsed.email || "",
      });
    } catch (e) {
      localStorage.clear();
      router.push("/login?role=employer");
    }

    // 2. లైవ్ డేటా కౌంట్స్
    async function loadStats() {
      try {
        const [oppRes, appRes] = await Promise.all([
          fetch("/api/opportunity"),
          fetch("/api/applications"),
        ]);

        const oppData = await oppRes.json();
        const appData = await appRes.json();

        const allOpp = oppData.success && oppData.opportunities ? oppData.opportunities : [];
        const allApp = appData.success && appData.applications ? appData.applications : [];

        setStats({
          activeJobs: allOpp.filter((o: any) => o.type === "JOB").length,
          internships: allOpp.filter((o: any) => o.type === "INTERNSHIP").length,
          applications: allApp.length,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      }
    }

    loadStats();
  }, [router]);

  function handleLogout() {
    localStorage.clear();
    router.push("/login?role=employer");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              CareerConnect
            </Link>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              Employer Hub
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">{employer.companyName}</p>
              <p className="text-xs text-slate-500">{employer.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {/* Welcome Banner */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">Recruitment Dashboard</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Welcome back, {employer.companyName} 🚀
          </h1>
          <p className="mt-1 text-slate-600">
            Post opportunities, track active listings, and review top candidates.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-600">
                +
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">Post Opportunity</h2>
              <p className="mt-1 text-sm text-slate-500">
                Create a new job or internship opening for freshers and students.
              </p>
            </div>
            <Link
              href="/employer/post"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Create Post →
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                📢
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">My Posts</h2>
              <p className="mt-1 text-sm text-slate-500">
                View, edit, or close your active job and internship postings.
              </p>
            </div>
            <Link
              href="/employer/posts"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Manage Posts →
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                👥
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">Applications</h2>
              <p className="mt-1 text-sm text-slate-500">
                Review submitted applications and shortlist qualified candidates.
              </p>
            </div>
            <Link
              href="/employer/applications"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              View Applications →
            </Link>
          </div>
        </div>

        {/* Quick Overview */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">Quick Overview</h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Jobs
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">{stats.activeJobs}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Internships
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">{stats.internships}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Applications
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">{stats.applications}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}