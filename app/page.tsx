"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <div className="text-2xl font-bold">
          Career<span className="text-blue-400">Connect</span>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#home"
            className="text-slate-300 hover:text-white"
          >
            Home
          </a>

          <a
            href="#features"
            className="text-slate-300 hover:text-white"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-slate-300 hover:text-white"
          >
            How It Works
          </a>

          <a
            href="#about"
            className="text-slate-300 hover:text-white"
          >
            About
          </a>

          {/* ONLY SIGN UP */}
          <button
            onClick={() => router.push("/signup")}
            className="rounded-lg bg-blue-500 px-5 py-2 font-semibold text-white hover:bg-blue-600"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="px-8 py-28 text-center"
      >
        <div className="mx-auto max-w-4xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Your Career. Your Opportunity.
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Connect Your Skills
            <br />
            With The Right
            <br />
            <span className="text-blue-400">
              Career Opportunities
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Career Connect helps students discover jobs and internships
            while helping employers find skilled and motivated talent.
          </p>

          {/* GET STARTED */}
          <div className="mt-10">
            <button
              onClick={() => router.push("/signup")}
              className="rounded-lg bg-blue-500 px-8 py-3 font-semibold hover:bg-blue-600"
            >
              Get Started
            </button>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="px-8 py-20"
      >
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              PLATFORM FEATURES
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Everything You Need For Your Career
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {/* CARD 1 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <div className="mb-5 text-3xl">
                🎯
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                Find Opportunities
              </h3>

              <p className="leading-7 text-slate-400">
                Discover relevant jobs and internships based on your
                skills and career interests.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <div className="mb-5 text-3xl">
                📄
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                Build Your Profile
              </h3>

              <p className="leading-7 text-slate-400">
                Create a professional profile and showcase your skills
                to potential employers.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <div className="mb-5 text-3xl">
                🤝
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                Connect With Employers
              </h3>

              <p className="leading-7 text-slate-400">
                Connect students and employers through one simple
                career opportunity platform.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-white/10 px-8 py-20"
      >
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              How Career Connect Works
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold">
                1
              </div>

              <h3 className="font-semibold">
                Create Account
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Register as a student or employer.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold">
                2
              </div>

              <h3 className="font-semibold">
                Build Profile
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Add your skills and professional information.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold">
                3
              </div>

              <h3 className="font-semibold">
                Find Opportunities
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Explore jobs and internships.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold">
                4
              </div>

              <h3 className="font-semibold">
                Apply & Grow
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Apply for opportunities and grow your career.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-8 py-24 text-center"
      >
        <div className="mx-auto max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            ABOUT CAREER CONNECT
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Connecting Skills With Opportunities
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            Career Connect brings students and employers together in
            one platform, making it easier to discover opportunities,
            showcase skills and take the next step in your career.
          </p>

          <button
            onClick={() => router.push("/signup")}
            className="mt-8 rounded-lg bg-blue-500 px-8 py-3 font-semibold hover:bg-blue-600"
          >
            Join Career Connect
          </button>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">

          <div>
            <div className="text-xl font-bold">
              Career<span className="text-blue-400">
                Connect
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Connecting skills with opportunities.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 Career Connect. All rights reserved.
          </p>

        </div>
      </footer>

    </main>
  );
}