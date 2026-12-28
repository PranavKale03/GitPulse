# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two confirmed primary audiences:

- **Profile README builders:** developers decorating their GitHub profile who want a good-looking card pasted in within about a minute.
- **Open-source maintainers:** established contributors who want to show real activity, and who may customize cards or self-host.

## Product Purpose

GitPulse turns a GitHub username into SVG cards (stats, contribution streak, trophies) that embed in a profile README with one line of markdown. It succeeds when a visitor sees a card they are proud of, copies the markdown, and keeps it on their profile.

## Positioning

Better-looking cards. The visual quality of the cards themselves is the reason to choose GitPulse over other README card generators.

## Operating Context

- Site flow: enter a username, preview the live card, switch between stats, streak and trophies, copy the markdown.
- The markdown is pasted into the README of the user's `username/username` repository.
- The cards are then seen on GitHub, not on the GitPulse site: served as images inside a README, on GitHub's light or dark page, next to other people's content.
- Supporting pages: docs (getting started, API reference, themes, FAQ), privacy, terms.

## Capabilities and Constraints

- Stats card: repositories, stars, followers, contributions in the last year. Streak card: current streak. Trophies: thresholds for stars, commits and followers.
- Current card endpoints: `/api/cards/stats`, `/api/cards/streak`, `/api/trophies`. The older `/api/stats` and `/api/streak` stay supported because people have pasted them into READMEs.
- All three cards accept seven themes and hex overrides (`bg`, `border`, `title`, `text`, `accent`, `icon`). `dark`, `light` and `neon` share the classic layout; `route`, `skyline`, `ledger` and `blueprint` have their own, drawn from real contribution data.
- "Contributions" is GitHub's contribution-calendar total (about the last year, all contribution types), not lifetime commits.
- The classic stats card's ring is the share of days in the last year with a contribution. No card gives a grade.
- GitHub data is cached for one hour, so "real-time" is not literally accurate.
- The documented limit of 60 requests per hour per IP exists in code but is not applied to any route.
- Self-hosting requires a `GITHUB_TOKEN`; Upstash Redis is optional.
- No sign-in is needed. Existing copy describes the service as open source (MIT) and free forever.

## Brand Commitments

- Name: **GitPulse**.
- Canonical URL: `https://gitspulse.vercel.app`.
- Logo: a G drawn as one branch ending in a commit. Files in `public/brand/` and `app/icon.svg`.
- Typeface: Figtree. The user asked for a professional look with few colours.
- Footer credit: Beyond Zero.

## Evidence on Hand

- Live cards rendered from real GitHub data; the default demo user is `PranavKale03`.
- Public source: https://github.com/PranavKale03/GitPulse
- No testimonials, user counts, adoption figures, benchmarks or press were found in the repository. Do not fabricate them.

## Product Principles

1. **The card is the product.** Its design quality is the claim, so it gets the most care.
2. **Design for where cards live.** Judge them inside a GitHub README, in light and dark, not only on the site.
3. **Username to copied markdown, without detours.** Customization is available but never required.
4. **Show real activity.** Every number, label and grade must reflect the person's actual GitHub data.
