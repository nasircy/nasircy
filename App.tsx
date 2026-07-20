import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { MyProjects } from './components/MyProjects';
import { Skills } from './components/Skills';
import { Photography } from './components/Photography';
import { FadeIn } from './components/FadeIn';
import type { Language } from './types';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const HomePage = ({ lang }: { lang: Language }) => (
  <>
    <Hero lang={lang} />
    <FadeIn threshold={0.25}>
      <About lang={lang} />
    </FadeIn>
    <FadeIn threshold={0.85} delay={250}>
      <Skills lang={lang} />
    </FadeIn>
    <FadeIn>
      <Experience lang={lang} />
    </FadeIn>
    <FadeIn>
      <MyProjects lang={lang} />
    </FadeIn>
    <FadeIn>
      <Certifications lang={lang} />
    </FadeIn>
  </>
);

const PhotographyPage = ({ lang }: { lang: Language }) => (
  <div className="pt-20 min-h-screen">
    <FadeIn>
      <Photography lang={lang} />
    </FadeIn>
  </div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('zh');

  const toggleLang = () => setLang(prev => prev === 'zh' ? 'en' : 'zh');

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col relative selection:bg-brand-500/20 selection:text-brand-900 bg-fcu-paper font-serif">
        <ScrollToTop />

        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-fcu-paper">
          <div className="absolute top-[-15%] right-[-5%] w-[640px] h-[640px] bg-brand-500/[0.04] rounded-full blur-[120px] animate-blob" />
          <div className="absolute bottom-[-10%] left-[-8%] w-[520px] h-[520px] bg-brand-400/[0.06] rounded-full blur-[100px] animate-blob" style={{ animationDelay: '4s' }} />
        </div>

        <Navbar
          lang={lang}
          toggleLang={toggleLang}
        />

        <main className="flex-grow z-10 relative">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/photography" element={<PhotographyPage lang={lang} />} />
          </Routes>
        </main>

        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
}
