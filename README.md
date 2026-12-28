<p align="center">
  <a href="https://gitspulse.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/banner-dark.png">
      <img src="public/brand/banner-light.png" alt="GitPulse" width="840">
    </picture>
  </a>
</p>

<p align="center">
  Stats, streak and trophy cards for your GitHub profile README. Free and open source.
</p>

<p align="center">
  <a href="https://gitspulse.vercel.app"><b>Make your card</b></a> ·
  <a href="https://gitspulse.vercel.app/docs">Docs</a> ·
  <a href="https://gitspulse.vercel.app/docs/themes">Themes</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <img src="https://gitspulse.vercel.app/api/cards/stats?username=PranavKale03" alt="GitPulse stats card">
  <img src="https://gitspulse.vercel.app/api/cards/streak?username=PranavKale03" alt="GitPulse streak card">
</p>

## Add a card to your profile

Enter your username at [gitspulse.vercel.app](https://gitspulse.vercel.app) and copy the markdown, or paste one of these into your profile README and replace `yourname`:

```md
![GitHub stats](https://gitspulse.vercel.app/api/cards/stats?username=yourname)
![GitHub streak](https://gitspulse.vercel.app/api/cards/streak?username=yourname)
![GitHub trophies](https://gitspulse.vercel.app/api/trophies?username=yourname)
```

Your profile README lives in a public repository named after you, such as `octocat/octocat`. [Getting started](https://gitspulse.vercel.app/docs/getting-started) covers creating one.

Cards update on their own. GitHub data is kept for an hour, so new activity can take about that long to appear.

## Options

All three cards accept these. See every design on the [themes page](https://gitspulse.vercel.app/docs/themes).

| Option | Default | What it sets |
| --- | --- | --- |
| `username` | Required | GitHub username |
| `theme` | `dark` | `dark`, `light`, `neon`, `route`, `skyline`, `ledger` or `blueprint` |
| `bg`, `border`, `title`, `text`, `accent` | From the theme | Colours, as hex without the `#` |
| `icon` | From the theme | Icon colour on the stats card; also part of some designs |

```md
![GitHub stats](https://gitspulse.vercel.app/api/cards/stats?username=yourname&theme=light&accent=e8461e)
```

## Run it yourself

You need [Node.js](https://nodejs.org) 22.18 or later, [pnpm](https://pnpm.io), and a [GitHub personal access token](https://github.com/settings/tokens). A classic token needs no scopes to read public data.

```bash
git clone https://github.com/PranavKale03/GitPulse.git
cd GitPulse
pnpm install
echo "GITHUB_TOKEN=your_token" > .env.local
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

To deploy, import your fork into [Vercel](https://vercel.com/new) and add `GITHUB_TOKEN` as an environment variable. Any host that runs Next.js works.

## Contributing

Bug reports, ideas and pull requests are welcome. Start with the [contributing guide](CONTRIBUTING.md). To report a vulnerability, follow the [security policy](SECURITY.md).

## License

[MIT](LICENSE) © 2026 Pranav Kale
