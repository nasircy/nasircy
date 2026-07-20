import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FadeIn } from './FadeIn';
import type { Language } from '../types';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  return (
    <div className="relative min-h-[88vh] flex items-center pt-28 pb-16 overflow-hidden section-paper">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-10 xl:gap-12">
          
          <div className="w-full lg:w-auto lg:max-w-[28rem] xl:max-w-[32rem] text-center lg:text-left">
            <FadeIn delay={100}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-5 font-serif leading-[1.05] text-fcu-ink">
                  Nasir Lin
                </h1>
            </FadeIn>

            <FadeIn delay={200}>
                <p className="text-lg md:text-xl text-fcu-muted mb-2 font-light tracking-wide">
                  {lang === 'zh' ? '國立臺北商業大學 資訊管理系' : 'Department of Information Management, NTUB'}
                </p>
                <div className="flex flex-col items-center lg:items-start mb-8">
                    <p className="text-sm md:text-base text-brand-600 tracking-wide font-semibold mb-2">
                       {lang === 'zh' ? '斜槓跨域' : 'Cross-domain Slash'}
                    </p>
                    <a href="mailto:hi@nasirlin.net" className="text-sm md:text-base text-fcu-muted hover:text-brand-600 transition-colors tracking-wide border-b border-fcu-line hover:border-brand-500 pb-0.5">
                       hi@nasirlin.net
                    </a>
                </div>
            </FadeIn>

            <FadeIn delay={300}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                  <button
                    onClick={() => document.getElementById('my-projects')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group px-6 py-3 bg-brand-500 text-white text-sm font-semibold rounded-full transition-all hover:bg-brand-600 active:scale-95 flex items-center space-x-2 shadow-md"
                  >
                    <span>{lang === 'zh' ? '查看作品' : 'View Projects'}</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <a 
                    href="https://www.linkedin.com/in/nasirlincy"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-white/80 border border-brand-500/30 hover:border-brand-500/60 text-brand-600 text-sm font-medium rounded-full transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
            </FadeIn>
          </div>

          <div className="shrink-0 w-[260px] sm:w-[300px] lg:w-[320px] xl:w-[340px]">
             <FadeIn delay={200} className="w-full">
                 <div className="relative aspect-square group mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-brand-500/15 rounded-full blur-2xl scale-95 opacity-80 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    
                    <div className="relative h-full w-full rounded-full overflow-hidden border-[5px] border-white shadow-xl ring-2 ring-brand-500/20 bg-white z-10 transform transition-transform duration-700 group-hover:-translate-y-1">
                        <img 
                            src="assets/profile.jpg" 
                            alt="Nasir Lin" 
                            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.onerror = null;
                                target.src = "https://placehold.co/480x480/f7f6f3/3d6b1f?text=Nasir+Lin";
                            }}
                        />
                    </div>
                 </div>
             </FadeIn>
          </div>
        </div>
        
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce opacity-35">
             <ChevronDown size={20} className="text-brand-600" />
        </div>
      </div>
    </div>
  );
};
