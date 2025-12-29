import React, { useEffect, useRef } from 'react';

const Skills = () => {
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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="reveal space-y-12 scroll-mt-24">
      <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">The Technical Stack</h2>
          <p className="text-gray-400 mt-2 text-lg">Core technologies I use to bring ideas to life.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Frontend Column */}
          <div className="bg-surface-dark/50 backdrop-blur-sm p-8 rounded-3xl border border-border-dark hover:border-primary/40 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 group">
              <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">data_object</span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-white">Frontend Mastery</h3>
              </div>
              
              <div className="space-y-6">
                  {[
                    { name: 'React / Next.js', level: '95%' },
                    { name: 'Tailwind CSS', level: '98%' },
                    { name: 'JavaScript (ES6+)', level: '90%' }
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-primary font-bold">{skill.level}</span>
                      </div>
                      <div className="h-2 w-full bg-background-dark rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: skill.level }}></div>
                      </div>
                    </div>
                  ))}
              </div>
          </div>

          {/* Backend/AI Column */}
          <div className="bg-surface-dark/50 backdrop-blur-sm p-8 rounded-3xl border border-border-dark hover:border-purple-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/5 group">
              <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">cloud</span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-white">Cloud & AI</h3>
              </div>
              
              <div className="space-y-6">
                  {[
                    { name: 'Firebase (Firestore/Auth)', level: '92%', color: 'bg-purple-500', text: 'text-purple-500' },
                    { name: 'AI Integration (Gemini)', level: '85%', color: 'bg-purple-500', text: 'text-purple-500' },
                    { name: 'Node.js / Express', level: '85%', color: 'bg-purple-500', text: 'text-purple-500' }
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className={`${skill.text} font-bold`}>{skill.level}</span>
                      </div>
                      <div className="h-2 w-full bg-background-dark rounded-full overflow-hidden border border-white/5">
                        <div className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: skill.level }}></div>
                      </div>
                    </div>
                  ))}
              </div>
          </div>
      </div>
    </section>
  );
};

export default Skills;