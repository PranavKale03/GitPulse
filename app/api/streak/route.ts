
import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubContributions, calculateStreak } from "@/lib/github";
import { getTheme } from "@/lib/themes";
import { generateStreakSVG } from "@/lib/svg";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get("user");
    const themeName = searchParams.get("theme") || "dark";

    if (!username) {
        return new NextResponse("Missing user parameter", { status: 400 });
    }

    try {
        const calendar = await fetchGitHubContributions(username);
        const streak = calculateStreak(calendar);

        const theme = getTheme(themeName);
        const svg = generateStreakSVG(streak, username, theme);

        return new NextResponse(svg, {
            headers: {
                "Content-Type": "image/svg+xml",
                "Cache-Control": "public, max-age=3600, s-maxage=3600",
            },
        });
    } catch (error: any) {
        console.error(error);
        return new NextResponse(`Error: ${error.message}`, { status: 500 });
    }
}
