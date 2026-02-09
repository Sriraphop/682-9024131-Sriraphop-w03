export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="space-y-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Welcome to <span className="gradient-text">My Creative Universe</span>
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto">
          Passionate about building digital experiences that blend aesthetic beauty with technical excellence.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 pt-4">
        <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25">
          Explore Projects
        </button>
        <button className="px-8 py-3 glass-morphism hover:bg-white/10 text-white rounded-full font-semibold transition-all hover:scale-105 active:scale-95">
          About Me
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl pt-20">
        {[
          { title: "Visual Design", desc: "Crafting beautiful interfaces that resonate with users." },
          { title: "Modern Tech", desc: "Using the latest frameworks like Next.js and Tailwind." },
          { title: "User Focus", desc: "Prioritizing accessibility and seamless interaction." },
        ].map((item, i) => (
          <div key={i} className="glass-morphism p-8 text-left hover:border-primary/50 transition-colors group">
            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
            <p className="text-neutral-400 mt-0 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
