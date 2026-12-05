const USERNAME = "holyarsenic";
const ORGS = ["AOSSIE-Org", "RocketChat"];

export interface GitHubPR {
  id: number;
  number: number;
  title: string;
  org: string;
  repo: string;
  url: string;
  status: "merged" | "open" | "closed";
  createdAt: string;
}

interface GitHubApiItem {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  html_url: string;
  created_at: string;
  repository_url: string;
  pull_request?: {
    merged_at?: string | null;
  };
}

async function fetchJson(url: string) {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function getOrgPullRequests(): Promise<GitHubPR[]> {
  const orgFilter = ORGS.map((org) => `org:${org}`).join("+");
  const data = await fetchJson(
    `https://api.github.com/search/issues?q=type:pr+author:${USERNAME}+${orgFilter}&sort=created&order=desc&per_page=20`
  );

  return (data?.items ?? []).map((item: GitHubApiItem) => {
    const [org, name] = item.repository_url.split("/").slice(-2);
    return {
      id: item.id,
      number: item.number,
      title: item.title,
      org,
      repo: `${org}/${name}`,
      url: item.html_url,
      status: item.pull_request?.merged_at
        ? "merged"
        : item.state === "open"
          ? "open"
          : "closed",
      createdAt: item.created_at,
    };
  });
}

export async function getTotalContributions(): Promise<number> {
  const data = await fetchJson(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`
  );
  return data?.total?.lastYear ?? 0;
}
