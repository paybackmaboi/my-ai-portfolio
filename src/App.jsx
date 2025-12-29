import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import NeuralBackground from './components/NeuralBackground';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="relative min-h-screen">
      <NeuralBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="w-full max-w-5xl mx-auto px-6 space-y-32 py-20">
          <Hero />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <footer className="border-t border-border-dark py-12 text-center text-gray-500 text-sm">
            <p>© 2024 Roy.dev | Engineered for performance.</p>
        </footer>
      </div>
      <ChatWidget />
    </div>
  );
}

export default App;