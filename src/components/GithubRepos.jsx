// useState stores the data, and useEffect runs the fetch when the section loads.
import { useState, useEffect } from "react";
import SectionTitle from "./SectionTitle";

// Props: username is the GitHub account, and only is the list of repo names we want to show.
export default function GithubRepos({ username, only }) {
  // The repos state holds the list we got from GitHub.
  const [repos, setRepos] = useState([]);
  // The loading state is true while we wait for GitHub to answer.
  const [loading, setLoading] = useState(true);
  // The error state holds an error message if something goes wrong.
  const [error, setError] = useState("");

  useEffect(() => {
    // The AbortController lets us cancel the request if the component disappears.
    const controller = new AbortController();

    // This async function does the actual fetching.
    const loadRepos = async () => {
      // try/catch lets us handle errors without crashing the page.
      try {
        setLoading(true);
        setError("");
        // await pauses here until GitHub answers.
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
          { signal: controller.signal }
        );
        // If GitHub says something went wrong, we throw an error so the catch block handles it.
        if (!res.ok) throw new Error(`GitHub responded with status ${res.status}`);
        // Turn the answer into a JavaScript array.
        const data = await res.json();
        // Keep only the repos listed in "only", ignoring upper or lower case.
        const wanted = only.map((name) => name.toLowerCase());
        setRepos(data.filter((repo) => wanted.includes(repo.name.toLowerCase())));
      } catch (err) {
        // Cancelling the request on purpose is not a real error, so we skip it.
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        // finally always runs, so the loading message goes away whether it worked or not.
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadRepos();
    // The cleanup cancels the request if the component leaves the page.
    return () => controller.abort();
  }, [username, only]);

  return (
    <section id="repos" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter III" title="Live from GitHub" subtitle="Selected repositories, fetched from the GitHub API." />

      {/* The loading message shows while we wait. */}
      {loading && <p className="font-display italic text-muted">Loading repositories...</p>}

      {/* The error message shows in red if the fetch failed. */}
      {error && (
        <p className="border border-ember p-4 text-ember" role="alert">
          Could not load repositories: {error}
        </p>
      )}

      {/* If the fetch worked but nothing matched, we say so. */}
      {!loading && !error && repos.length === 0 && (
        <p className="font-display italic text-muted">No matching repositories found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Each repo becomes a card, and GitHub gives every repo a unique id we use as the key. */}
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