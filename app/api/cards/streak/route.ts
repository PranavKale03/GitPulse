
import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubContributions, calculateStreak, calendarDays } from "@/lib/github";
import { generateStreakSVG, generateErrorSVG } from "@/lib/svg";
import { getTheme } from "@/lib/themes";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get("username") || searchParams.get("user");
    const themeName = searchParams.get("theme") || "dark";

    // Custom theme overrides
    const overrides = {
        bg: searchParams.get("bg"),
        border: searchParams.get("border"),
        title: searchParams.get("title"),
        text: searchParams.get("text"),
        accent: searchParams.get("accent"),
        icon: searchParams.get("icon"),
    };

    if (!username) {
        const svg = generateErrorSVG("Missing 'username' parameter");
        return new NextResponse(svg, {
            headers: { "Content-Type": "image/svg+xml" },
        });
    }

    try {
        const calendar = await fetchGitHubContributions(username);
        const streak = calculateStreak(calendar);

        const theme = getTheme(themeName, overrides);
        const svg = generateStreakSVG({ user: username, streak, days: calendarDays(calendar) }, theme);

        return new NextResponse(svg, {
            headers: {
                "Content-Type": "image/svg+xml",
                "Cache-Control": "public, max-age=3600, s-maxage=3600",
            },
        });
    } catch (error: any) {
        console.error(error);
        const svg = generateErrorSVG(error.message || "Failed to fetch streak");
        return new NextResponse(svg, {
            headers: { "Content-Type": "image/svg+xml" },
        });
    }
}
