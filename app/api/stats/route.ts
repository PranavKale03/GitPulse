import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubUser } from "@/lib/github";
import { generateStatsSVG } from "@/lib/svg";
import { getTheme } from "@/lib/themes";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get("user");
    const themeName = searchParams.get("theme") || "dark";

    if (!username) {
        return new NextResponse("Missing user parameter", { status: 400 });
    }

    try {
        const data = await fetchGitHubUser(username);
        const theme = getTheme(themeName);
        const svg = generateStatsSVG(data, theme);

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
