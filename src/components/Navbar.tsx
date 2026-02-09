import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism m-4 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold gradient-text">
        Portfolio
      </Link>
      <div className="hidden md:flex space-x-8">
        <Link href="/" className="nav-link">Home</Link>
        <Link href="/bio" className="nav-link">Bio</Link>
        <Link href="/assignment" className="nav-link">Assignment</Link>
        <Link href="/project" className="nav-link">Project</Link>
        <Link href="/components" className="nav-link">Components</Link>
      </div>
      <button className="md:hidden p-2 text-foreground">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
    </nav>
  );
};

export default Navbar;
