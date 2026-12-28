# Contributing to GitPulse

Thanks for helping. Bug reports, ideas, docs fixes and code are all welcome.

## Before you start

- **Found a bug or have an idea?** [Open an issue](https://github.com/PranavKale03/GitPulse/issues/new/choose).
- **Small fix?** Go straight to a pull request.
- **Larger change, or a change to how a card looks?** Open an issue first. Cards already sit in people's profiles, so changes to them affect everyone who uses one.

## Set up

Follow [Run it yourself](README.md#run-it-yourself) in the README, using your fork's URL.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/api/` | The endpoints that return cards |
| `lib/svg.ts` | How each card is drawn |
| `lib/themes.ts` | Built-in themes |
| `lib/designs.ts` | Card layouts used by the route, skyline, ledger and blueprint themes |
| `lib/trophies.ts` | Trophy names and requirements |
| `lib/github.ts` | Requests to GitHub |
| `app/docs/` | Documentation pages |
| `components/` | The website |

To add a theme, add an entry to `lib/themes.ts`. The homepage and the themes page pick it up; add its name to `app/docs/api/page.tsx` and the README.

## Before you open a pull request

```bash
pnpm test
pnpm build
```

- Keep each pull request to one change, and say why it's needed.
- Include a screenshot if you changed a card or a page.
- Don't break existing card URLs. They are pasted into READMEs we can't update.

By taking part you agree to follow the [code of conduct](CODE_OF_CONDUCT.md).
