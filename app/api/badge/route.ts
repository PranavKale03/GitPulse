import { NextRequest, NextResponse } from "next/server";
import { generateBadgeSVG, parseViews } from "@/lib/badge";
import { isUsername } from "@/lib/cards";
import { fetchGitHubUser } from "@/lib/github";
import { generateErrorSVG } from "@/lib/svg";
import { getTheme } from "@/lib/themes";

/**
 * komarev.com keeps the count. It adds one only when GitHub's image proxy asks, which it knows by the
 * user agent, so the caller's is passed on. Never cached, or views would go uncounted.
 */
async function fetchViews(username: string, userAgent: string) {
    const res = await fetch(`https://komarev.com/ghpvc/?username=${username}`, {
        cache: "no-store",
        headers: { "User-Agent": userAgent },
        signal: AbortSignal.timeout(3000),
    });
    return res.ok ? parseViews(await res.text()) : null;
}

export async function GET(req: NextRequest) {
    const { username = "", type, theme, ...overrides } = Object.fromEntries(req.nextUrl.searchParams);
    const svg = (body: string, cache: string) =>
        new NextResponse(body, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": cache } });

    if (!isUsername(username)) return svg(generateErrorSVG("Missing or invalid 'username' parameter"), "no-store");

    const badge = type === "views" ? "views" : "followers";
    const value = await (badge === "views"
        ? fetchViews(username, req.headers.get("user-agent") ?? "")
        : fetchGitHubUser(username).then((user) => user.followers as number)
    ).catch((error) => (console.error(error), null));

    return svg(
        generateBadgeSVG(badge, value, getTheme(theme, overrides)),
        badge === "views" || value === null ? "no-cache, no-store, must-revalidate" : "public, max-age=3600, s-maxage=3600",
    );
}
