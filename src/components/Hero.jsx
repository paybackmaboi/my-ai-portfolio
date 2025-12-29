import { useState, useEffect } from 'react';
import React from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const phrases = ["React & AI", "Firebase Apps", "Next.js", "Modern Web"];

  useEffect(() => {
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let timeout;

    const type = () => {
      const currentPhrase = phrases[currentPhraseIndex];

      if (isDeleting) {
        currentCharIndex--;
      } else {
        currentCharIndex++;
      }

      setText(currentPhrase.substring(0, currentCharIndex));

      let typeSpeed = isDeleting ? 60 : 150;

      if (!isDeleting && currentCharIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        typeSpeed = 500;
      }

      timeout = setTimeout(type, typeSpeed);
    };

    timeout = setTimeout(type, 100);
    return () => clearTimeout(timeout);
  }, []);

  const openChat = () => {
    window.dispatchEvent(new CustomEvent('openChatWidget'));
  };

  return (
    <section className="flex flex-col-reverse md:flex-row gap-12 items-center justify-between pt-10">
      <div className="flex-1 text-center md:text-left space-y-8">

        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20 backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          <span className="text-xs font-bold text-primary uppercase tracking-widest">
            Available for Internship
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-black leading-tight tracking-tight">
          Building with <br />
          <span className="text-primary">{text}</span>
          <span className="text-primary animate-blink">|</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
          Full-Stack Developer specializing in <strong>Firebase</strong>, React, and Intelligent Systems.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <button
            onClick={openChat}
            className="bg-primary hover:bg-primary-hover px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 flex items-center gap-3"
          >
            <span className="material-symbols-outlined">forum</span>
            Chat with AI
          </button>

          <a
            href="#projects"
            className="bg-surface-dark border border-border-dark hover:border-gray-500 px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-3"
          >
            Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
