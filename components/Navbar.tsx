import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Language } from '../types';

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, toggleLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (target: string) => {
    if (target === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target === 'photography') {
      navigate('/photography');
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(target);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled
        ? 'bg-fcu-paper/90 backdrop-blur-xl border-fcu-line py-3 shadow-sm'
        : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 max-w-5xl flex items-center justify-between">
        <div
          className="cursor-pointer group"
          onClick={() => handleNavigation('home')}
        >
          <span className="text-xl md:text-2xl font-bold tracking-tight text-fcu-ink group-hover:text-brand-600 transition-colors font-serif block">
            Nasir Lin
          </span>
        </div>

        <div className="flex items-center space-x-6 md:space-x-10">
          <button onClick={() => handleNavigation('experience')} className="text-sm font-medium text-fcu-muted hover:text-brand-500 transition-colors">
            {lang === 'zh' ? '經歷' : 'Experience'}
          </button>

          <button
            onClick={toggleLang}
            className="px-4 py-1.5 rounded-full border border-brand-500/20 hover:border-brand-500/40 bg-white/70 hover:bg-white text-xs font-semibold tracking-wider transition-all duration-300 text-brand-500 backdrop-blur-md"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>
        </div>
      </div>
    </nav>
  );
};
