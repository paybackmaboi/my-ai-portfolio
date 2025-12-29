import React, { useEffect, useRef } from 'react';

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const articles = sectionRef.current.querySelectorAll('article');
    articles.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="space-y-16 scroll-mt-24">
        <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Selected Works</h2>
            <p className="text-gray-400 mt-2 text-lg">Featured projects that demonstrate my problem-solving skills.</p>
        </div>
        
        <div className="grid gap-12">
            {/* Project 1: SpotLite */}
            <article className="reveal flex flex-col md:flex-row bg-surface-dark border border-border-dark rounded-[2.5rem] overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                <div className="md:w-1/2 aspect-video overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1000" 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
                      alt="SpotLite"
                    />
                </div>
                <div className="p-8 md:p-10 md:w-1/2 flex flex-col justify-center space-y-6">
                    <h3 className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">SpotLite</h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                        A high-performance marketplace developed for the Sinulog Hackathon. Leverages <strong>Firebase</strong> for real-time inventory management and user authentication, connecting local vendors with a broader audience.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {['React', 'Firebase', 'Hackathon', 'Tailwind'].map(tag => (
                            <span key={tag} className="bg-primary/10 text-primary px-4 py-1.5 rounded-xl text-xs font-bold border border-primary/20">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="pt-2">
                        <button className="text-white hover:text-primary font-bold flex items-center gap-2 transition-colors">
                            View Case Study <span className="material-symbols-outlined text-sm">arrow_outward</span>
                        </button>
                    </div>
                </div>
            </article>

            {/* Project 2: FoodOS */}
            <article className="reveal flex flex-col md:flex-row-reverse bg-surface-dark border border-border-dark rounded-[2.5rem] overflow-hidden group hover:border-green-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/5">
                <div className="md:w-1/2 aspect-video overflow-hidden relative">
                    <div className="absolute inset-0 bg-green-500/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000" 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
                      alt="FoodOS"
                    />
                </div>
                <div className="p-8 md:p-10 md:w-1/2 flex flex-col justify-center space-y-6">
                    <h3 className="text-3xl font-display font-bold text-white group-hover:text-green-500 transition-colors">FoodOS</h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                        Smart kitchen operations system that automates tracking to reduce operational friction and food waste. Built with Node.js and features predictive stock analysis.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {['Node.js', 'Automation', 'Express', 'Utility'].map(tag => (
                            <span key={tag} className="bg-green-500/10 text-green-500 px-4 py-1.5 rounded-xl text-xs font-bold border border-green-500/20">
                                {tag}
                            </span>
                        ))}
                    </div>
                     <div className="pt-2">
                        <button className="text-white hover:text-green-500 font-bold flex items-center gap-2 transition-colors">
                            View Code <span className="material-symbols-outlined text-sm">code</span>
                        </button>
                    </div>
                </div>
            </article>
        </div>
    </section>
  );
};

export default Projects;