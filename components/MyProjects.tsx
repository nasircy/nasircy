import React from 'react';
import { ExternalLink, Database, Keyboard, MessageCircle, Github, PlayCircle, Code2, Link2, Chrome } from 'lucide-react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

const projects = [
  {
    title: { zh: "NY-Short 短網址平台", en: "NY-Short URL Shortener" },
    icon: Link2,
    link: "https://nsir.uk",
    desc: { 
      zh: "利用 Astro 框架，建立一套個人的短網址平台！", 
      en: "A personal URL shortener platform built utilizing the Astro framework." 
    }
  },
  {
    title: { zh: "NY-Short 短網址Chrome擴充", en: "NY-Short Chrome Extension" },
    icon: Chrome,
    link: "https://chromewebstore.google.com/detail/ny-short-%E8%B6%85%E7%B4%9A%E7%89%B9%E5%88%A5%E4%B8%94%E5%BF%AB%E9%80%9F%E7%9A%84%E7%9F%AD%E7%B6%B2%E5%9D%80%E6%9C%8D%E5%8B%99/eaddldpmbbdccogjeldhelkppohkfonh",
    desc: { 
      zh: "將 NY-Short 短網址平台額外新增一套 Chrome 擴充，並成功通過 Google 審核並上架至 Chrome 擴充商店！", 
      en: "A companion Chrome extension for the NY-Short platform, which successfully passed Google's review and was published on the Chrome Web Store." 
    }
  },
  {
    title: { zh: "北商大教學評量自動填寫", en: "NTUB Course Evaluation Auto-Fill" },
    icon: Chrome,
    link: "https://chromewebstore.google.com/detail/%E5%8C%97%E5%95%86%E5%A4%A7%E6%95%99%E5%AD%B8%E8%A9%95%E9%87%8F%E8%87%AA%E5%8B%95%E5%A1%AB%E5%AF%AB/neammodmhlmfccinhknhbppojgkdeahg",
    desc: {
      zh: "這個是一個讓北商大同學在面臨填寫教學評量時，如果覺得繁瑣，可以利用這個工具快速填寫！",
      en: "A Chrome extension that helps NTUB students quickly complete course evaluations when the process feels tedious."
    }
  },
  {
    title: { zh: "NTUB體育器材借還系統", en: "NTUB Sports Equipment System (PM)" },
    icon: Database,
    link: "https://ntubpeo.web.app",
    desc: { 
      zh: "利用 HTML5 + CSS + JS 搭配 Firebase 後端建置體育器材室校園器材借還系統工具，並擔任 Dev & PM。", 
      en: "Built with HTML5, CSS, JS, and Firebase to replace Google Forms for sports equipment management. Lead Developer & PM." 
    }
  },
  {
    title: { zh: "LINEBOT：小羊請問要吃啥？", en: "LINEBOT: Little Sheep, What to Eat?" },
    icon: MessageCircle,
    link: "https://github.com/nasircy/whattoeatsheep",
    desc: { 
      zh: "利用 Line Official Account LINE PUSH 結合 VPS Docker，建立一款極輕量級附近餐點查詢機器人。", 
      en: "Built a lightweight food query bot using Line Official Account (PUSH API) and VPS Docker." 
    }
  },
  {
    title: { zh: "1zTeSt 輕鬆試", en: "1zTeSt Campus Quiz System" },
    icon: Keyboard,
    link: "https://1ztests.web.app",
    desc: { 
      zh: "利用 HTML5 + CSS + JS 搭配 Firebase 後端建置一款可供校園測驗專用的線上工具，解決許多師生及學術界人士之痛點。", 
      en: "An online campus quiz tool built with HTML5, CSS, JS, and Firebase, solving key pain points for students and academics." 
    }
  },
  {
    title: { zh: "大二資料庫期末專題：銀行與 DDoS", en: "Database Final: Bank & DDoS Analysis" },
    icon: PlayCircle,
    link: "https://youtu.be/jwmJFXA7tpw",
    desc: {
      zh: "交叉分析銀行地理位置與 DDoS 攻擊數據，並將枯燥的數據轉化為劇情短片呈現，是資料庫理論推向實務的最佳展示。",
      en: "Cross-analysis of bank locations and DDoS data, presented as a narrative short film applying database theory in practice."
    }
  },
  {
    title: { zh: "My Github", en: "My Github" },
    icon: Github,
    link: "https://github.com/nasircy",
    desc: {
      zh: "查看更多專案原始碼與開發紀錄。",
      en: "Check out more project source codes and development history."
    }
  }
];

interface ProjectData {
  title: { zh: string; en: string };
  icon: React.ComponentType<{ className?: string; size?: number }>;
  link: string;
  desc: { zh: string; en: string };
}

interface ProjectCardProps {
  p: ProjectData;
  lang: Language;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ p, lang }) => {
  const Icon = p.icon;

  return (
    <a 
      href={p.link} 
      target="_blank" 
      rel="noreferrer"
      className="group block w-[288px] sm:w-[300px] md:w-[320px] h-[360px] shrink-0 mx-3 rounded-2xl border border-fcu-line bg-white/95 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/25 hover:shadow-lg"
    >
      <div className="flex flex-col items-center text-center h-full p-7">
        <div className="w-14 h-14 rounded-2xl bg-brand-500/8 border border-brand-500/10 flex items-center justify-center mb-5 group-hover:bg-brand-500/12 transition-colors shrink-0">
          <Icon className="text-brand-500" size={26} />
        </div>

        <h3 className="text-lg font-bold text-fcu-ink mb-3 leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
          {p.title[lang]}
        </h3>

        <p className="text-sm text-fcu-muted leading-relaxed line-clamp-5 flex-1 text-justify w-full">
          {p.desc[lang]}
        </p>

        <div className="mt-5 inline-flex items-center text-xs font-semibold tracking-wide text-brand-500 group-hover:text-brand-600 shrink-0">
          <span>{lang === 'zh' ? '查看專案' : 'Visit Project'}</span>
          <ExternalLink size={12} className="ml-1.5 opacity-80" />
        </div>
      </div>
    </a>
  );
};

export const MyProjects: React.FC<Props> = ({ lang }) => {
  const renderTrack = (prefix: string) =>
    projects.map((p, i) => (
      <ProjectCard key={`${prefix}-${i}`} p={p as ProjectData} lang={lang} />
    ));

  return (
    <div id="my-projects" className="py-28 relative section-cream overflow-hidden border-t border-fcu-line">
      <div className="container mx-auto px-6 max-w-5xl mb-14">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-center font-serif text-fcu-ink mb-3">
             Projects
          </h2>
          <p className="text-center text-fcu-muted max-w-2xl mx-auto">
             {lang === 'zh' ? '精選專案與開發作品' : 'Featured Projects & Development Works'}
          </p>
        </FadeIn>
      </div>

      <div className="relative w-full marquee-mask overflow-hidden group/projects">
        <div className="flex w-max animate-marquee-loop py-1 group-hover/projects:[animation-play-state:paused]">
          <div className="flex shrink-0">{renderTrack('a')}</div>
          <div className="flex shrink-0" aria-hidden="true">{renderTrack('b')}</div>
        </div>
      </div>
    </div>
  );
};
