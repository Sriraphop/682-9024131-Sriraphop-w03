export default function AssignmentPage() {
    const assignments = [
        { title: "React Fundamentals", status: "Completed", grade: "A", desc: "Building core components and understanding state." },
        { title: "Tailwind Styling", status: "Completed", grade: "A+", desc: "Creating responsive and beautiful layouts without custom CSS." },
        { title: "Next.js App Router", status: "In Progress", grade: "-", desc: "Mastering server components and dynamic routing." },
        { title: "API Integration", status: "Pending", grade: "-", desc: "Fetching data from external services securely." },
    ];

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold gradient-text">Academic Assignments</h1>
                <p className="text-neutral-400 max-w-2xl">
                    A track record of my academic progress and practical exercises in modern web development.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {assignments.map((item, idx) => (
                    <div key={idx} className="glass-morphism p-8 flex flex-col justify-between group hover:border-primary/50 transition-all">
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                                        item.status === 'In Progress' ? 'bg-orange-500/10 text-orange-400' : 'bg-neutral-800 text-neutral-500'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                            <p className="text-neutral-400 mt-2">{item.desc}</p>
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                            <span className="text-sm text-neutral-500 uppercase tracking-widest">Grade</span>
                            <span className="text-2xl font-black text-white">{item.grade}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
