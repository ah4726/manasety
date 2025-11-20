import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Users, Lightbulb, TrendingUp, Phone } from 'lucide-react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Audience from './components/Audience';
import Experience from './components/Experience';
import Conclusion from './components/Conclusion';
import CharacterCreator from './components/CharacterCreator';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'الرئيسية' },
    { id: 'problem', label: 'المشكلة' },
    { id: 'solution', label: 'الحل' },
    { id: 'audience', label: 'العملاء' },
    { id: 'experience', label: 'الخبرات' },
    { id: 'character', label: 'شخصيتك' },
    { id: 'conclusion', label: 'الخاتمة' },
  ];

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-sm shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
              <GraduationCap className="h-8 w-8 text-brand-accent ml-2" />
              <span className="font-bold text-xl tracking-wider">منصتي</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 space-x-reverse">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium hover:text-brand-accent transition-colors px-3 py-2 rounded-md"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-white hover:bg-brand-light focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-dark/95 backdrop-blur-sm absolute w-full border-t border-brand-light">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-right px-3 py-4 rounded-md text-base font-medium hover:bg-brand-light hover:text-brand-accent transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Sections */}
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="problem">
          <Problem />
        </section>
        <section id="solution">
          <Solution />
        </section>
        <section id="audience">
          <Audience />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="character">
          <CharacterCreator />
        </section>
        <section id="conclusion">
          <Conclusion />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark py-8 text-center border-t border-brand-light/30">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-brand-muted text-sm">
            © {new Date().getFullYear()} جميع الحقوق محفوظة | منصة متكاملة للطلاب والخريجين
          </p>
          <p className="text-xs text-brand-muted/50 mt-2">
            by Ahmed Azzazy
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;