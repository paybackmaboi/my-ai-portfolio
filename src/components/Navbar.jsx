import React from 'react';
const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-dark bg-background-dark/80 backdrop-blur-md transition-all duration-300">
      <div className="px-6 md:px-10 py-4 flex items-center justify-between mx-auto max-w-7xl">
        
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="size-9 flex items-center justify-center bg-primary/20 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h2 className="text-xl font-display font-bold tracking-tight text-white group-hover:text-primary-hover transition-colors">
            Roy.dev
          </h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Home', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={item === 'Home' ? '#' : `#${item.toLowerCase()}`}
              className="text-gray-400 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </a>
          ))}
          
          <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2 transform hover:-translate-y-0.5">
            Resume 
            <span className="material-symbols-outlined text-sm">download</span>
          </button>
        </nav>

        {/* Mobile Menu Toggle (Placeholder for future functionality) */}
        <button className="md:hidden p-2 text-gray-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;