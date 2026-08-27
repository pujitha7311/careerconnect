"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();

  const [profile, setProfile] = useState({
    name: "Student",
    email: "Loading...",
    skills: "",
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputSkills, setInputSkills] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        const userSkills = parsedUser.skills
          ? Array.isArray(parsedUser.skills)
            ? parsedUser.skills.join(", ")
            : parsedUser.skills
          : "";

        setProfile({
          name: parsedUser.name || "Student",
          email: parsedUser.email || "student@example.com",
          skills: userSkills,
        });
        setInputSkills(userSkills);
      } catch (err) {
        console.error("Failed to parse user session", err);
      }
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    router.push("/login");
  }

  // స్కిల్స్ సేవ్ చేసే ఫంక్షన్
  function handleSaveSkills(e: React.FormEvent) {
    e.preventDefault();

    const savedUser = localStorage.getItem("user");
    let updatedUserData: any = {};

    if (savedUser) {
      try {
        updatedUserData = JSON.parse(savedUser);
      } catch (err) {
        console.error(err);
      }
    }

    // డేటాను అప్‌డేట్ చేయడం
    updatedUserData.skills = inputSkills;
    localStorage.setItem("user", JSON.stringify(updatedUserData));

    // స్టేట్ అప్‌డేట్
    setProfile((prev) => ({
      ...prev,
      skills: inputSkills,
    }));

    setIsModalOpen(false);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            CareerConnect
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">Student Dashboard</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Welcome back, {profile.name} 👋
          </h1>
          <p className="mt-1 text-slate-600">
            Find jobs and internships and manage your applications.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <div className="text-2xl">💼</div>
              <h2 className="mt-3 text-lg font-bold text-slate-900">Browse Jobs</h2>
              <p className="mt-1 text-sm text-slate-500">
                Find jobs matching your skills and career goals.
              </p>
            </div>
            <Link
              href="/student/jobs"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Explore →
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <div className="text-2xl">🎓</div>
              <h2 className="mt-3 text-lg font-bold text-slate-900">Find Internships</h2>
              <p className="mt-1 text-sm text-slate-500">
                Explore internships from companies and startups.
              </p>
            </div>
            <Link
              href="/student/jobs"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Explore →
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <div className="text-2xl">📋</div>
              <h2 className="mt-3 text-lg font-bold text-slate-900">My Applications</h2>
              <p className="mt-1 text-sm text-slate-500">
                Track the jobs and internships you have applied for.
              </p>
            </div>
            <Link
              href="/student/applications"
              className="mt-6 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Explore →
            </Link>
          </div>
        </div>

        {/* Dynamic Profile Section */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">My Profile</h3>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold text-slate-500">Name</p>
              <p className="mt-1 text-base font-bold text-slate-900">{profile.name}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold text-slate-500">Email</p>
              <p className="mt-1 text-base font-bold text-slate-900">{profile.email}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold text-slate-500">Skills</p>
              {profile.skills ? (
                <p className="mt-1 text-base font-bold text-slate-900">{profile.skills}</p>
              ) : (
                <p className="mt-1 text-sm italic text-slate-400">No skills added yet</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              {profile.skills ? "Update Skills" : "Add Skills"}
            </button>
          </div>
        </div>
      </section>

      {/* Edit Skills Modal (Pop-up) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">
              {profile.skills ? "Update Your Skills" : "Add Your Skills"}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Enter your key skills separated by commas.
            </p>

            <form onSubmit={handleSaveSkills} className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase text-slate-600">
                  Skills
                </label>
                <input
                  type="text"
                  value={inputSkills}
                  onChange={(e) => setInputSkills(e.target.value)}
                  placeholder="e.g. React, Next.js, Node.js, Python, Figma"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Save Skills
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}