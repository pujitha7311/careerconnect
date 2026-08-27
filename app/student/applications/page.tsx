"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Application {
  _id: string;
  jobTitle: string;
  company: string;
  jobType: string;
  status: "Pending" | "Reviewed" | "Shortlisted" | "Rejected";
  createdAt: string;
}

export default function StudentApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudentApplications() {
      const savedUser = localStorage.getItem("user");
      if (!savedUser) {
        setLoading(false);
        return;
      }

      const user = JSON.parse(savedUser);
      const email = user.email;

      try {
        const res = await fetch(`/api/applications?email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.success) {
          setApplications(data.applications || []);
        }
      } catch (err) {
        console.error("Failed to load applications", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStudentApplications();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            CareerConnect
          </Link>
          <Link
            href="/student/dashboard"
            className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">My Applications</h1>
          <p className="mt-1 text-slate-600">Track the real-time status of your job applications.</p>
        </div>

        {loading ? (
          <p className="text-slate-500">Loading your applications...</p>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-slate-500">You haven't applied to any opportunities yet.</p>
            <Link
              href="/student/jobs"
              className="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Explore Jobs
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="border-b bg-slate-50 text-xs font-semibold uppercase text-slate-700">
                <tr>
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Applied Date</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-bold text-slate-900">{app.jobTitle}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{app.company}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          app.jobType === "JOB" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {app.jobType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          app.status === "Shortlisted"
                            ? "bg-green-100 text-green-700"
                            : app.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}