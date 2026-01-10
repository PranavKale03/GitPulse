
import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubUser, fetchTotalStars, fetchTotalCommits } from "@/lib/github";
import { calculateTrophies } from "@/lib/trophies";
import { generateTrophiesSVG } from "@/lib/svg";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get("username") || searchParams.get("user");

    if (!username) {
        return new NextResponse("Missing user parameter", { status: 400 });
    }

    try {
        const [user, stars, commits] = await Promise.all([
            fetchGitHubUser(username),
            fetchTotalStars(username),
            fetchTotalCommits(username),
        ]);

        const stats = {
            stars,
            commits,
            followers: user.followers,
        };

        const trophies = calculateTrophies(stats);
        const svg = generateTrophiesSVG(trophies, username);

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
