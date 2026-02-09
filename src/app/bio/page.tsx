export default function BioPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
            <section className="space-y-6">
                <h1 className="text-4xl font-bold gradient-text">Biography</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="relative aspect-square rounded-2xl overflow-hidden glass-morphism p-2">
                        <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                            <span className="text-6xl">👤</span>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">About Me</h2>
                        <p className="text-neutral-400">
                            I am a dedicated developer focused on creating meaningful connections through technology.
                            My journey started with a simple curiosity about how things work, which blossomed into
                            a full-scale passion for web development and design systems.
                        </p>
                        <p className="text-neutral-400">
                            With a background in computer science and a keen eye for aesthetics, I bridge the
                            gap between robust engineering and intuitive user interfaces.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-3xl font-bold">Skills & Expertise</h2>
                <div className="flex flex-wrap gap-3">
                    {['React', 'Next.js', 'Typescript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'UI/UX Design', 'Framer Motion'].map((skill) => (
                        <span key={skill} className="px-4 py-2 rounded-full glass-morphism text-sm font-medium hover:text-primary transition-colors cursor-default">
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-3xl font-bold font-semibold">Experience</h2>
                <div className="space-y-6">
                    {[
                        { role: "Senior Frontend Developer", company: "Tech Dynamic", period: "2023 - Present" },
                        { role: "Web Developer", company: "Aesthetic Apps", period: "2021 - 2023" },
                    ].map((job, idx) => (
                        <div key={idx} className="glass-morphism p-6 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold">{job.role}</h3>
                                <p className="text-neutral-400 mt-0">{job.company}</p>
                            </div>
                            <span className="text-primary font-medium">{job.period}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
