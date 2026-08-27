"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Opportunity {
  _id: string;
  type: "JOB" | "INTERNSHIP";
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
  salary?: string;
  experience?: string;
  deadline: string;
  createdAt: string;
}

export default function EmployerPostsPage() {
  const [posts, setPosts] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch opportunities from MongoDB
  async function fetchPosts() {
    try {
      setLoading(true);
      setError("");

      // cache: "no-store" assures fresh data from DB every time
      const response = await fetch("/api/opportunity", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch posts");
      }

      // Handle both opportunities or jobs array
      const items = data.opportunities || data.jobs || [];
      setPosts(items);
    } catch (err: any) {
      console.error("FETCH ERROR:", err);
      setError(err.message || "Could not load posts.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            CareerConnect
          </Link>
          <div className="flex gap-3">
            <Link
              href="/employer/post"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              + Post New Opportunity
            </Link>
            <Link
              href="/employer/dashboard"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Manage Posts</h1>
            <p className="mt-1 text-slate-600">
              View and track all the opportunities you have posted.
            </p>
          </div>
          <button
            onClick={fetchPosts}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Status Messages */}
        {loading && (
          <div className="mt-10 text-center text-slate-500">
            <p className="animate-pulse">Loading opportunities from database...</p>
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        {/* Posts Grid */}
        {!loading && !error && posts.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <div className="text-4xl">📄</div>
            <h3 className="mt-3 font-semibold text-slate-900">No posts found</h3>
            <p className="mt-1 text-sm text-slate-500">
              You haven't posted any jobs or internships yet.
            </p>
            <Link
              href="/employer/post"
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Your First Post
            </Link>
          </div>
        )}

        {!loading && posts.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div
                key={post._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        post.type === "JOB"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {post.type}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">
                    {post.title}
                  </h2>
                  <p className="text-sm font-medium text-slate-600">
                    {post.company} • <span className="text-slate-500">{post.location}</span>
                  </p>

                  <p className="mt-3 line-clamp-3 text-sm text-slate-500">
                    {post.description}
                  </p>

                  {/* Skills tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.skills?.map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  {post.salary && (
                    <p className="text-sm font-semibold text-slate-800">
                      💰 {post.salary}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-slate-400">
                    Deadline: {new Date(post.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}