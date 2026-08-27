"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type OpportunityType = "JOB" | "INTERNSHIP";

export default function PostOpportunityPage() {
  const router = useRouter();
  const [type, setType] = useState<OpportunityType>("JOB");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    skills: "",
    salary: "",
    experience: "",
    deadline: "",
  });

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      // 1. Send data to your MongoDB API Route
      const response = await fetch("/api/opportunity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type, // "JOB" or "INTERNSHIP"
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to post opportunity.");
      }

      // 2. Success state
      setIsError(false);
      setMessage(
        `${type === "JOB" ? "Job" : "Internship"} posted successfully!`
      );

      // Reset form
      setFormData({
        title: "",
        company: "",
        location: "",
        description: "",
        skills: "",
        salary: "",
        experience: "",
        deadline: "",
      });

      // 3. Automatically redirect to employer posts after 1.5 seconds
      setTimeout(() => {
        router.push("/employer/posts");
        router.refresh();
      }, 1500);

    } catch (error: any) {
      console.error("POST ERROR:", error);
      setIsError(true);
      setMessage(error.message || "Something went wrong while posting.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-indigo-600"
          >
            CareerConnect
          </Link>

          <Link
            href="/employer/dashboard"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">
            Employer Portal
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Post an Opportunity
          </h1>

          <p className="mt-2 text-slate-600">
            Publish a job or internship and connect with talented
            candidates.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          {/* Opportunity Type Selection */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-800">
              What do you want to post?
            </label>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setType("JOB");
                  setMessage("");
                }}
                className={`rounded-xl border p-5 text-left transition ${
                  type === "JOB"
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <div className="text-3xl">💼</div>

                <h2 className="mt-3 font-bold text-slate-900">
                  Job
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Full-time, part-time or other employment
                  opportunities.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setType("INTERNSHIP");
                  setMessage("");
                }}
                className={`rounded-xl border p-5 text-left transition ${
                  type === "INTERNSHIP"
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <div className="text-3xl">🎓</div>

                <h2 className="mt-3 font-bold text-slate-900">
                  Internship
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Internship opportunities for students and freshers.
                </p>
              </button>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium">
                {type === "JOB"
                  ? "Job Title"
                  : "Internship Title"}
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder={
                  type === "JOB"
                    ? "Example: Frontend Developer"
                    : "Example: React Developer Intern"
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Company / Startup Name
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                placeholder="Enter company name"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Example: Hyderabad / Remote"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Describe the role and responsibilities..."
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Required Skills
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                required
                placeholder="Example: JavaScript, React, HTML, CSS"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  {type === "JOB"
                    ? "Salary"
                    : "Stipend"}
                </label>

                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder={
                    type === "JOB"
                      ? "Example: ₹4 - ₹8 LPA"
                      : "Example: ₹10,000 / month"
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Experience
                </label>

                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Example: Fresher / 0-2 years"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Application Deadline
              </label>

              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {message && (
              <div
                className={`rounded-lg p-4 text-sm font-medium ${
                  isError
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-green-50 text-green-700 border border-green-200"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Publishing..."
                : `Post ${
                    type === "JOB" ? "Job" : "Internship"
                  }`}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}