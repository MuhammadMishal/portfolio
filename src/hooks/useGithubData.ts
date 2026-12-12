import { useCallback, useEffect, useState } from "react";
import type { GithubRepo, GithubUser, RequestStatus } from "@/types";

interface GithubData {
  status: RequestStatus;
  user: GithubUser | null;
  repos: GithubRepo[];
  error: string | null;
  retry: () => void;
}

/**
 * Loads real data from the public GitHub REST API (no token needed).
 * When no username is configured it stays idle, so no numbers are ever invented.
 */
export function useGithubData(username: string): GithubData {
  const [status, setStatus] = useState<RequestStatus>(username ? "loading" : "idle");
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!username) {
      setStatus("idle");
      return;
    }
    const controller = new AbortController();
    setStatus("loading");
    setError(null);

    const base = `https://api.github.com/users/${encodeURIComponent(username)}`;

    (async () => {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch(base, { signal: controller.signal }),
          fetch(`${base}/repos?per_page=100&sort=updated`, { signal: controller.signal }),
        ]);
        if (userRes.status === 404) throw new Error(`No GitHub user named "${username}" was found.`);
        if (userRes.status === 403 || repoRes.status === 403)
          throw new Error("GitHub's API rate limit was reached. Please try again later.");
        if (!userRes.ok || !repoRes.ok) throw new Error("GitHub returned an unexpected response.");

        const userJson = (await userRes.json()) as GithubUser;
        const repoJson = (await repoRes.json()) as GithubRepo[];
        setUser(userJson);
        setRepos(repoJson);
        setStatus("success");
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Couldn't load GitHub data.");
        setStatus("error");
      }
    })();

    return () => controller.abort();
  }, [username, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { status, user, repos, error, retry };
}
