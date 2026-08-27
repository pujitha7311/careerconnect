"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") || "student";

  const [role, setRole] = useState(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. యూజర్ ఆల్రెడీ లాగిన్ అయి ఉంటే ఆటోమేటిక్‌గా డాష్‌బోర్డ్‌కు పంపడం
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        if (user.role?.toUpperCase() === "EMPLOYER") {
          router.replace("/employer/dashboard");
        } else {
          router.replace("/student/dashboard");
        }
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
  }, [router]);

  // 2. లాగిన్ సబ్మిట్ ఫంక్షన్
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Invalid credentials");
        setLoading(false);
        return;
      }

      // యూజర్ డేటాను localStorage లో భద్రపరచడం
      localStorage.setItem("user", JSON.stringify(data.user));

      // రోల్ ప్రకారం సరైన డాష్‌బోర్డ్‌కు పంపడం
      if (data.user.role?.toUpperCase() === "EMPLOYER") {
        router.push("/employer/dashboard");
      } else {
        router.push("/student/dashboard");
      }
    } catch (err: any) {
      alert("Login error: " + err.message);
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
        <p className="mt-1 text-sm text-slate-500">Sign in to your account</p>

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

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Don't have an account?{" "}
          <Link href={`/signup?role=${role}`} className="font-semibold text-indigo-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}