import { useState, useEffect, useMemo } from "react";
import SectionTitle from "./SectionTitle";

// This finds the project in projects.js that points to the same GitHub repo.
function findProject(projects, repoName) {
  return projects.find((p) => p.repo?.toLowerCase().endsWith(`/${repoName.toLowerCase()}`));
}

// GithubRepos loads my repos from the GitHub API and shows the ones I picked.
export default function GithubRepos({ username, only = [], projects = [] }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`GitHub answered with status ${res.status}.`);
        setRepos(await res.json());
      } catch (err) {
        // An abort only means the page was closed, so it is not a real error.
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRepos();
    return () => controller.abort();
  }, [username]);

  // Keep only the repos I picked, in the same order as my list.
  const shown = useMemo(() => {
    if (only.length === 0) return repos;
    return only
      .map((name) => repos.find((r) => r.name.toLowerCase() === name.toLowerCase()))
      .filter(Boolean);
  }, [repos, only]);

  return (
    <section id="repos" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="Chapter III"
          title="Live from GitHub"
          sub="My repositories, loaded from the GitHub API."
        />

        {loading && <p className="text-muted">Loading repositories...</p>}
        {error && <p className="text-ember">Could not load repositories: {error}</p>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((repo) => {
            const project = findProject(projects, repo.name);
            const description = project?.description || repo.description || "No description yet.";

            return (
              <article key={repo.id} className="card flex flex-col">
                <h3 className="text-xl text-amber">{repo.name}</h3>
                <p className="mt-3 text-sm">{description}</p>

                {project?.highlights && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5 text-xs uppercase tracking-wider text-muted">
                  {repo.language && <span className="tag">{repo.language}</span>}
                  <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-4 self-start"
                >
                  View Repo
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}