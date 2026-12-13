import { useState, useEffect } from "react";
import SectionTitle from "./SectionTitle";

export default function GithubRepos({ username }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadRepos = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`GitHub responded with status ${res.status}`);
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadRepos();
    return () => controller.abort();
  }, [username]);

  return (
    <section id="repos" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter III" title="Live from GitHub" subtitle="My latest repositories, fetched from the GitHub API." />

      {loading && <p className="font-display italic text-muted">Loading repositories...</p>}

      {error && (
        <p className="border border-ember p-4 text-ember" role="alert">
          Could not load repositories: {error}
        </p>
      )}

      {!loading && !error && repos.length === 0 && (
        <p className="font-display italic text-muted">No public repositories found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {repos.map(({ id, name, description, language, stargazers_count, html_url }) => (
          <a key={id} href={html_url} target="_blank" rel="noreferrer" className="card block">
            <h3 className="text-xl text-neon">{name}</h3>
            <p className="mt-2 min-h-12 text-sm text-muted">{description || "No description provided."}</p>
            <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-wider text-amber">
              <span>{language || "Unknown"}</span>
              <span>{stargazers_count} stars</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}