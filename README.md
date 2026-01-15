# 📊 GitState - GitHub Profile Stats & Streaks

> **Dynamically generated stats, streaks, and trophies for your GitHub Profile README.**

<p align="center">
  <img src="https://gitspulse.vercel.app/api/stats?user=PranavKale03">
</p>

---

<p align="center">
  <img src="https://gitspulse.vercel.app/api/streak?user=PranavKale03">
</p>

---

<p align="center">
  <img src="https://gitspulse.vercel.app/api/trophies?user=PranavKale03">
</p>

_(Replace `PranavKale03` with your GitHub username to see your stats!)_

## 🚀 Features

- **📈 GitHub Stats Card**: Displays your repositories, followers, following, and account creation date.
- **🔥 Contributions Streak**: Tracks your current daily contribution streak.
- **🏆 Trophies**: Awards trophies based on your stars, commits, and followers.
- **⚡ Super Fast**: Built with Next.js and deployed on Vercel Edge Network.
- **🎨 SVG Images**: Crisp, scalable images that look great on any screen.

## 🛠️ Usage

Copy and paste the following into your GitHub Profile `README.md`.

### 1. Stats Card

```md
![GitHub Stats](https://gitspulse.vercel.app/api/stats?user=YOUR_USERNAME)
```

### 2. Streak Card

```md
![GitHub Streak](https://gitspulse.vercel.app/api/streak?user=YOUR_USERNAME)
```

### 3. Trophies

```md
![GitHub Trophies](https://gitspulse.vercel.app/api/trophies?user=YOUR_USERNAME)
```

---

## 🏗️ Self-Hosting (Build Your Own)

Want to run your own instance? It's easy!

### 1. Clone the Repo

```bash
git clone https://github.com/PranavKale03/git-state.git
cd git-state
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory and add your GitHub Token.

```env
GITHUB_TOKEN  =  your_github_pat_token
```

> **Note**: Generate a [GitHub Personal Access Token](https://github.com/settings/tokens) with `repo` and `user` scopes.

### 4. Run Locally

```bash
pnpm run dev
```

Visit `http://localhost:3000/api/stats?user=yourusername`.

## 🚀 Deploy to Vercel

The easiest way to deploy is to use Vercel.

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Add `GITHUB_TOKEN` to the **Environment Variables** in Vercel settings.
4.  Deploy! 🚀

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## Copyright

Copyright (c) 2026 Pranav Kale
