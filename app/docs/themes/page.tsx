
import Image from "next/image";

export default function ThemesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold mb-4 text-white">Themes Gallery</h1>
                <p className="text-xl text-muted-foreground">
                    Explore the built-in themes available in GitPulse.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {/* Dark Theme */}
                <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Dark (Default)</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=dark</span>
                    </div>
                    <div className="p-8 flex justify-center bg-[#0d1117]">
                        {/* Placeholder for visual representation or actual img tag */}
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=dark"
                            alt="Dark Theme Preview"
                            className="shadow-2xl rounded-lg"
                        />
                    </div>
                </div>

                {/* Neon Theme */}
                <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Neon</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=neon</span>
                    </div>
                    <div className="p-8 flex justify-center bg-black">
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=neon"
                            alt="Neon Theme Preview"
                            className="shadow-2xl rounded-lg shadow-purple-500/20"
                        />
                    </div>
                </div>

                {/* Light Theme */}
                <div className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Light</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=light</span>
                    </div>
                    <div className="p-8 flex justify-center bg-white">
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=light"
                            alt="Light Theme Preview"
                            className="shadow-2xl rounded-lg border border-gray-200"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
