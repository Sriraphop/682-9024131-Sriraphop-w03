export default function ProjectPage() {
    const projects = [
        {
            title: "E-Commerce Reimagined",
            tech: ["Next.js", "Stripe", "Prisma"],
            desc: "A headless commerce solution focused on performance and conversion."
        },
        {
            title: "SaaS Dashboard Assets",
            tech: ["React", "Chart.js", "Tailwind"],
            desc: "A comprehensive toolkit for data visualization and user management."
        },
        {
            title: "AI Writing Assistant",
            tech: ["OpenAI", "Node.js", "Vercel"],
            desc: "Leveraging LLMs to help writers overcome creative blocks."
        },
    ];

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold gradient-text">Featured Projects</h1>
                <p className="text-neutral-400 max-w-2xl">
                    A selection of projects where I push the boundaries of what's possible on the web.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-12">
                {projects.map((project, idx) => (
                    <div key={idx} className="group relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center glass-morphism p-4 md:p-8">
                        <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden relative border border-white/5">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-600/20 group-hover:opacity-100 opacity-50 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl">🚀</span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-3xl font-bold">{project.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-xs font-mono text-primary px-2 py-1 bg-primary/10 rounded">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <p className="text-neutral-400 text-lg leading-relaxed">
                                {project.desc}
                            </p>
                            <button className="flex items-center gap-2 font-bold text-white hover:text-primary transition-colors group/btn">
                                View Case Study
                                <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
