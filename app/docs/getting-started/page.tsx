
export default function GettingStartedPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold mb-4 text-white">Getting Started</h1>
                <p className="text-xl text-muted-foreground">
                    A step-by-step guide to adding GitPulse cards to your GitHub profile.
                </p>
            </div>

            <section className="space-y-6">
                <div className="border-l-2 border-[var(--electric-blue)] pl-6 py-2">
                    <h3 className="text-xl font-semibold text-white mb-2">1. Create a Special Repository</h3>
                    <p className="text-gray-400">
                        If you haven't already, create a new public repository on GitHub with the same name as your username (e.g., <code>username/username</code>).
                        Initialize it with a <code>README.md</code>. This is your special profile repository.
                    </p>
                </div>

                <div className="border-l-2 border-[var(--neon-purple)] pl-6 py-2">
                    <h3 className="text-xl font-semibold text-white mb-2">2. Choose Your Cards</h3>
                    <p className="text-gray-400 mb-4">
                        Decide which stats you want to display. We offer Stats, Streaks, and Trophies (coming soon).
                    </p>
                    <div className="bg-black/50 p-4 rounded-md border border-white/10 mb-4">
                        <p className="font-mono text-sm text-green-400">
                            [![Stats](https://gitpulse.vercel.app/api/cards/stats?username=PranavKale03&theme=dark)](https://github.com/PranavKale03/GitPulse)
                        </p>
                    </div>
                </div>

                <div className="border-l-2 border-green-500 pl-6 py-2">
                    <h3 className="text-xl font-semibold text-white mb-2">3. Paste into README</h3>
                    <p className="text-gray-400">
                        Edit your <code>README.md</code> file on GitHub and paste the markdown code. Commit the changes, and you're done!
                        The images will automatically update to reflect your latest activity.
                    </p>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 text-white">Next Steps</h2>
                <ul className="list-disc list-inside text-gray-400 space-y-2">
                    <li>Check out the <a href="/docs/api" className="text-[var(--electric-blue)] hover:underline">API Reference</a> for advanced options.</li>
                    <li>Explore <a href="/docs/themes" className="text-[var(--electric-blue)] hover:underline">Themes</a> to match your style.</li>
                </ul>
            </section>
        </div>
    );
}
