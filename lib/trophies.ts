export interface Trophy {
    name: string;
    icon: string;
    description: string;
    of: keyof UserStats;
    at: number;
}

export interface UserStats {
    stars: number;
    commits: number;
    followers: number;
}

export const TROPHIES: Trophy[] = [
    { name: "First Star", icon: "🌟", description: "1+ Stars", of: "stars", at: 1 },
    { name: "Rising Star", icon: "⭐", description: "10+ Stars", of: "stars", at: 10 },
    { name: "Star Struck", icon: "🤩", description: "100+ Stars", of: "stars", at: 100 },
    { name: "Galaxy Brain", icon: "🌌", description: "500+ Stars", of: "stars", at: 500 },
    { name: "Committed", icon: "💻", description: "100+ Commits", of: "commits", at: 100 },
    { name: "Code Machine", icon: "🤖", description: "500+ Commits", of: "commits", at: 500 },
    { name: "Git Master", icon: "🔥", description: "1k+ Commits", of: "commits", at: 1000 },
    { name: "Famous", icon: "😎", description: "10+ Followers", of: "followers", at: 10 },
    { name: "Influencer", icon: "📢", description: "100+ Followers", of: "followers", at: 100 },
    { name: "Celeb", icon: "📸", description: "500+ Followers", of: "followers", at: 500 },
];

export const calculateTrophies = (stats: UserStats) => TROPHIES.filter((t) => stats[t.of] >= t.at);
