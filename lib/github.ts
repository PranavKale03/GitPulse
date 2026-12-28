
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

if (!GITHUB_TOKEN) {
  throw new Error("Missing GITHUB_TOKEN environment variable");
}

const NOT_FOUND = "GitHub user not found. Check the username in the card address.";

export async function fetchGitHubUser(username: string) {
  const res = await fetch(`https://api.github.com/users/${username}`, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
    },
    next: { revalidate: 3600 },
  });

  if (res.status === 404) throw new Error(NOT_FOUND);
  if (!res.ok) {
    throw new Error(`Failed to fetch user data: ${res.statusText}`);
  }

  return res.json();
}

export async function fetchGitHubContributions(username: string) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch contributions: ${res.statusText}`);
  }

  const data = await res.json();
  if (!data.data?.user) throw new Error(data.errors?.[0]?.type === "NOT_FOUND" ? NOT_FOUND : "GitHub didn’t return this data. Try again shortly.");
  return data.data.user.contributionsCollection.contributionCalendar;
}

export function calculateStreak(calendar: any) {
  const weeks = calendar.weeks;
  let streak = 0;
  let currentStreak = 0;
  let maxStreak = 0; // Not used for now but good to have

  // Flatten all days
  const days = weeks.flatMap((week: any) => week.contributionDays);

  // Sort by date descending (today -> past)
  days.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const today = new Date().toISOString().split('T')[0];
  let streakBroken = false;

  for (const day of days) {
    // Skip future days if any (shouldn't happen with standard API but safe check)
    if (day.date > today) continue;

    if (day.contributionCount > 0) {
      if (!streakBroken) {
        currentStreak++;
      }
    } else {
      // If it's today and 0 contributions, streak is not broken yet (can still contribute today)
      if (day.date === today) {
        continue;
      }
      streakBroken = true;
    }
  }


  return currentStreak;
}

export async function fetchTotalStars(username: string) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          nodes {
            stargazers {
              totalCount
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch stars: ${res.statusText}`);
  }

  const data = await res.json();
  if (!data.data?.user) throw new Error(data.errors?.[0]?.type === "NOT_FOUND" ? NOT_FOUND : "GitHub didn’t return this data. Try again shortly.");
  const repos = data.data.user.repositories.nodes;
  return repos.reduce((acc: number, repo: any) => acc + repo.stargazers.totalCount, 0);
}

type Calendar = { weeks: { contributionDays: { contributionCount: number; date: string }[] }[] };

/** Every day in the calendar, oldest first. */
export const calendarDays = (calendar: Calendar) =>
  calendar.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
