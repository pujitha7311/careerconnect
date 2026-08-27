"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") || "student";

  const [role, setRole] = useState<"student" | "employer">(
    defaultRole === "employer" ? "employer" : "student"
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    skills: "",
    companyName: "",
    companyType: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: role.toUpperCase(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Signup failed");
        setLoading(false);
        return;
      }

      // పాత బ్రౌజర్ డేటా మొత్తం క్లియర్ చేసి కొత్త ఫ్రెష్ యూజర్ డేటాను మాత్రమే సేవ్ చేయడం
      localStorage.clear();
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("🎉 Account created successfully!");

      // సరైన ఫ్రెష్ డ్యాష్‌బోర్డ్‌కి పంపడం
      if (data.user?.role?.toUpperCase() === "STUDENT") {
        router.push("/student/dashboard");
      } else {
        router.push("/employer/dashboard");
      }
    } catch (err: any) {
      alert("Signup error: " + err.message);
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Create an Account</h1>
        <p className="mt-1 text-sm text-slate-500">
          Join CareerConnect as a {role === "student" ? "Student" : "Employer"}
        </p>

        {/* Role Switcher */}
        <div className="mt-6 flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`w-1/2 rounded-lg py-2 text-xs font-bold transition ${
              role === "student" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600"
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole("employer")}
            className={`w-1/2 rounded-lg py-2 text-xs font-bold transition ${
              role === "employer" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600"
            }`}
          >
            Employer
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. John Doe"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
            />
          </div>

          {/* Student Specific Fields */}
          {role === "student" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700">College Name</label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. JNTU Hyderabad"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Skills (Comma separated)</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="e.g. React, Node.js, Python"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
                />
              </div>
            </>
          )}

          {/* Employer Specific Fields */}
          {role === "employer" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Company Name</label>
                <input
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="e.g. Google / Microsoft / TCS"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Company Type</label>
                <input
                  type="text"
                  value={formData.companyType}
                  onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
                  placeholder="e.g. MNC, Startup, Product"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-600"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}