import React, { useEffect, useRef } from 'react';

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="reveal scroll-mt-24">
      <div className="bg-gradient-to-br from-primary to-blue-700 rounded-[3rem] p-12 md:p-16 text-center space-y-8 shadow-2xl shadow-primary/20 relative overflow-hidden">
          
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-black text-white leading-tight">
              Let's build the future.
            </h2>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              I'm actively seeking OJT and internship positions where I can contribute to meaningful projects. Have a question or an idea?
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 pt-6">
                <a 
                  href="mailto:hello@roy.dev" 
                  className="bg-white text-primary px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all flex items-center gap-3 shadow-xl"
                >
                    <span className="material-symbols-outlined">mail</span> 
                    Send an Email
                </a>
                <a 
                  href="#" 
                  className="bg-blue-800/50 border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all flex items-center gap-3 backdrop-blur-sm"
                >
                    <span className="material-symbols-outlined">link</span> 
                    LinkedIn
                </a>
            </div>
          </div>
      </div>
    </section>
  );
};

export default Contact;