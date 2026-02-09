export default function ComponentsPage() {
    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold gradient-text">Reusable Components</h1>
                <p className="text-neutral-400 max-w-2xl">
                    A library of custom UI elements built with Tailwind CSS for rapid prototyping and consistent design.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
                {/* Buttons Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold">Interactive Buttons</h2>
                    <div className="glass-morphism p-8 flex flex-wrap gap-4 items-center justify-center min-h-[200px]">
                        <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:scale-105 transition-transform">Primary</button>
                        <button className="px-6 py-2 border border-white/20 text-white rounded-lg font-bold hover:bg-white/5 transition-colors">Secondary</button>
                        <button className="px-6 py-2 bg-accent text-white rounded-lg font-bold hover:shadow-[0_0_20px_rgba(244,114,182,0.5)] transition-all">Accent</button>
                    </div>
                </section>

                {/* Cards Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold">Glass Cards</h2>
                    <div className="glass-morphism p-8 flex items-center justify-center min-h-[200px]">
                        <div className="max-w-[240px] p-6 glass-morphism border-primary/20">
                            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary mb-4">
                                ✨
                            </div>
                            <h4 className="font-bold mb-2">Premium Experience</h4>
                            <p className="text-xs text-neutral-400">Blurred backgrounds and subtle borders for modern interfaces.</p>
                        </div>
                    </div>
                </section>

                {/* Badges Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold">State Badges</h2>
                    <div className="glass-morphism p-8 flex flex-wrap gap-3 items-center justify-center min-h-[200px]">
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-full border border-green-500/20">Success</span>
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-full border border-blue-500/20">Information</span>
                        <span className="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-bold rounded-full border border-red-500/20">Warning</span>
                    </div>
                </section>

                {/* Form Elements */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold">Input Fields</h2>
                    <div className="glass-morphism p-8 flex flex-col gap-4 items-center justify-center min-h-[200px]">
                        <input
                            type="text"
                            placeholder="Modern Input"
                            className="w-full max-w-sm px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                        <div className="flex items-center gap-2 w-full max-w-sm">
                            <div className="w-4 h-4 rounded-sm border border-primary bg-primary flex items-center justify-center text-[10px]">✓</div>
                            <span className="text-xs text-neutral-400">Custom Checkbox Style</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
