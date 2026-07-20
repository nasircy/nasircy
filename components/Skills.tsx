import React from 'react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

const skillRows = [
  {
    direction: 'normal',
    speed: '5s',
    items: [
      { name: "Python", url: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" },
      { name: "HTML5", url: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" },
      { name: "CSS3", url: "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" },
      { name: "Apps Script", url: "https://img.shields.io/badge/Apps_Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white" },
      { name: "Firebase", url: "https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" },
      { name: "MongoDB", url: "https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" },
      { name: "Redis", url: "https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" },
    ]
  },
  {
    direction: 'reverse',
    speed: '6s',
    items: [
      { name: "Linux", url: "https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" },
      { name: "Git", url: "https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" },
      { name: "Render", url: "https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" },
      { name: "Cloudflare", url: "https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" },
      { name: "Word", url: "https://img.shields.io/badge/Microsoft_Word-2B579A?style=for-the-badge&logo=microsoft-word&logoColor=white" },
      { name: "Excel", url: "https://img.shields.io/badge/Microsoft_Excel-217346?style=for-the-badge&logo=microsoft-excel&logoColor=white" },
      { name: "PowerPoint", url: "https://img.shields.io/badge/Microsoft_PowerPoint-B7472A?style=for-the-badge&logo=microsoft-powerpoint&logoColor=white" },
      { name: "Sheets", url: "https://img.shields.io/badge/Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white" },
      { name: "Photoshop", url: "https://img.shields.io/badge/Photoshop-31A8FF?style=for-the-badge&logo=adobephotoshop&logoColor=white" },
      { name: "Premiere Pro", url: "https://img.shields.io/badge/Premiere_Pro-9999FF?style=for-the-badge&logo=adobepremierepro&logoColor=white" },
    ]
  }
];

export const Skills: React.FC<Props> = ({ lang }) => {
  return (
    <div className="py-24 section-cream border-t border-fcu-line overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <FadeIn>
           <div className="flex items-center gap-3 mb-4 justify-center">
              <span className="section-label">
                 SKILL
              </span>
           </div>
           <h2 className="text-3xl font-bold text-center font-serif text-fcu-ink mb-2">
             Skills
           </h2>
           <p className="text-center text-fcu-muted max-w-2xl mx-auto">
             {lang === 'zh' ? '跨領域的技術整合能力' : 'Cross-domain technical integration capabilities'}
           </p>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-8 relative">
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-fcu-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-fcu-cream to-transparent z-10 pointer-events-none" />

        {skillRows.map((row, rowIndex) => (
          <div 
            key={rowIndex} 
            className="flex relative w-full overflow-hidden"
          >
            <div 
              className={`flex min-w-full gap-6 px-3 ${row.direction === 'reverse' ? 'animate-marquee-reverse' : 'animate-marquee'} hover:[animation-play-state:paused]`}
              style={{ animationDuration: row.speed }}
            >
              {[...Array(3)].map((_, i) => (
                <React.Fragment key={i}>
                  {row.items.map((skill, skillIndex) => (
                    <div 
                      key={`${rowIndex}-${i}-${skillIndex}`} 
                      className="shrink-0 transform transition-transform hover:scale-110 duration-300"
                    >
                      <img 
                        src={skill.url} 
                        alt={skill.name} 
                        className="h-10 md:h-12 shadow-lg rounded-md" 
                        loading="lazy"
                      />
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
