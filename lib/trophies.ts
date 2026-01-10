
export interface Trophy {
    name: string;
    icon: string;
    description: string;
    achieved: boolean;
}

export interface UserStats {
    stars: number;
    commits: number;
    followers: number;
}

export function calculateTrophies(stats: UserStats): Trophy[] {
    const trophies: Trophy[] = [];

    // Star Trophies
    if (stats.stars >= 1) trophies.push({ name: "First Star", icon: "🌟", description: "1+ Stars", achieved: true });
    if (stats.stars >= 10) trophies.push({ name: "Rising Star", icon: "⭐", description: "10+ Stars", achieved: true });
    if (stats.stars >= 100) trophies.push({ name: "Star Struck", icon: "🤩", description: "100+ Stars", achieved: true });
    if (stats.stars >= 500) trophies.push({ name: "Galaxy Brain", icon: "🌌", description: "500+ Stars", achieved: true });

    // Commit Trophies
    if (stats.commits >= 100) trophies.push({ name: "Committed", icon: "💻", description: "100+ Commits", achieved: true });
    if (stats.commits >= 500) trophies.push({ name: "Code Machine", icon: "🤖", description: "500+ Commits", achieved: true });
    if (stats.commits >= 1000) trophies.push({ name: "Git Master", icon: "🔥", description: "1k+ Commits", achieved: true });

    // 1000 Repos (Just Kidding, maybe followers?)
    if (stats.followers >= 10) trophies.push({ name: "Famous", icon: "😎", description: "10+ Followers", achieved: true });
    if (stats.followers >= 100) trophies.push({ name: "Influencer", icon: "📢", description: "100+ Followers", achieved: true });
    if (stats.followers >= 500) trophies.push({ name: "Celeb", icon: "📸", description: "500+ Followers", achieved: true });

    return trophies;
}
