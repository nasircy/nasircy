import React from 'react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

interface TimelineItemLocale {
  role: string;
  company: string;
  period: string;
  desc?: string;
}

interface TimelineItem {
  zh: TimelineItemLocale;
  en: TimelineItemLocale;
}

const workHistory = [
  {
    zh: {
      role: "臺大全國夏季學院 - 希臘羅馬神話 助教(TA)",
      company: "國立臺灣大學",
      period: "2026.07 - 2026.07",
      desc: "擔任課堂助教，協助課堂運行及協助學生相關庶務"
    },
    en: {
      role: "NTU Summer College - Greek & Roman Mythology Teaching Assistant (TA)",
      company: "National Taiwan University",
      period: "Jul. 2026 - Jul. 2026",
      desc: "Served as a teaching assistant, assisting with course operations and student-related affairs."
    }
  },
  {
    zh: {
      role: "文學季網站建置（接案）",
      company: "國立臺北商業大學",
      period: "2026.07 - 2026.07",
      desc: "協助校內通識中心建置文學季網站"
    },
    en: {
      role: "Literary Season Website Development (Freelance)",
      company: "National Taipei University of Business",
      period: "Jul. 2026 - Jul. 2026",
      desc: "Assisted the General Education Center in building the Literary Season website."
    }
  },
  {
    zh: {
      role: "資安稽核協助 Part-time (通識單位)",
      company: "臺北商業大學",
      period: "2026.06 - 2026.06",
      desc: "派任協助通識單位和教師協助處理單位於教育部稽核前校內檢測！確保能夠符合教育部稽核指標。"
    },
    en: {
      role: "Information Security Audit Assistant (Part-time)",
      company: "NTUB General Education Center",
      period: "Jun. 2026 - Jun. 2026",
      desc: "Assisted the General Education Center and faculty members with pre-audit internal inspections to ensure compliance with Ministry of Education audit indicators."
    }
  },
  {
    zh: {
      role: "高教深耕計畫 Research Scholarship (TA)",
      company: "臺北商業大學",
      period: "2026.03 - 至今",
      desc: "協助高老師計劃協助及課堂協助。"
    },
    en: {
      role: "Higher Education Sprout Project Research Scholarship (TA)",
      company: "NTUB",
      period: "Mar. 2026 - Present",
      desc: "Assisted Professor Kao with research project management and classroom instruction."
    }
  },
  {
    zh: {
      role: "資訊管理系 Parttime Assistant",
      company: "臺北商業大學",
      period: "2026.03 - 至今",
      desc: "協助系辦行政事務、處理學生諮詢及支援系上活動。"
    },
    en: {
      role: "Information Management Dept. Assistant",
      company: "NTUB",
      period: "Mar. 2026 - Present",
      desc: "Assist with department administration, student inquiries, and events."
    }
  },
  {
    zh: {
      role: "標註專員 Operations Listing & Content Temp",
      company: "Shopee 總部",
      period: "2026.01 - 2026.02",
      desc: "於總部商品營運部門，負責商品資料比對、商品資訊審核，每日KPI績效皆可達到1000商品，同時協助製作公司內部小工具，協助改善工作流程。"
    },
    en: {
      role: "Operations Listing & Content Temp",
      company: "Shopee HQ",
      period: "Jan. 2026 - Feb. 2026",
      desc: "Responsible for product data comparison and auditing in the Operations Dept. Achieved daily KPI of 1000 items while building internal tools to improve workflow."
    }
  },
  {
    zh: {
      role: "Xpress BI & Planning TEMP",
      company: "Shopee 總部",
      period: "2025.07 - 2025.08",
      desc: "於總部物流倉庫部門，協助證件審查、資料比對，同時協助其他主管交代之庶務 ！（運用Google Sheet + GAS 處理自動化開發）"
    },
    en: {
      role: "Xpress BI & Planning TEMP",
      company: "Shopee HQ",
      period: "Jul. 2025 - Aug. 2025",
      desc: "Assisted in Logistics Warehouse Dept. with ID verification, data comparison, and general tasks! (Utilized Google Sheet + GAS for automation)."
    }
  },
  {
    zh: {
      role: "UCAN 兼任助理 （通識中心）",
      company: "臺北商業大學",
      period: "2025.09 - 2026.01",
      desc: "協助熙中老師。"
    },
    en: {
      role: "UCAN Part-time Assistant (General Education Center)",
      company: "NTUB",
      period: "Sep. 2025 - Jan. 2026",
      desc: "Assisted Professor Hsi-Chung."
    }
  },
  {
    zh: {
      role: "教務處 Parttime Assistant",
      company: "臺北商業大學",
      period: "2025.03 - 2025.12",
      desc: "協助校內行政事務文件處理，公文傳遞，及其他庶務事項。"
    },
    en: {
      role: "Academic Affairs Office Parttime Assistant",
      company: "NTUB",
      period: "Mar. 2025 - Dec. 2025",
      desc: "Assisting with administrative document processing, official document delivery, and general affairs."
    }
  },
  {
    zh: {
      role: "校園體育器材借用系統：開發與維護",
      company: "臺北商業大學 系統專案負責人",
      period: "2025.02 - 至今",
      desc: "開發系統及維護系統。"
    },
    en: {
      role: "Campus Sports Equipment System: Dev & Maintenance",
      company: "NTUB System Project Lead",
      period: "Feb. 2025 - Present",
      desc: "System development and maintenance."
    }
  },
];

const awards: TimelineItem[] = [
  {
    zh: {
      role: "電腦應用組 全國第一名",
      company: "2024 智在生活 ABCD 應用競賽",
      period: "2024",
      desc: "將國高中時期經營的鋼琴譜YT頻道，結合資訊科技領域，搭配索譜系統建置規劃企劃，和頻道數據分析，將音樂領域結合資訊及商業分析，最終獲得了此獎項。"
    },
    en: {
      role: "National First Place (Computer App)",
      company: "2024 AI in Life: ABCD Applications",
      period: "2024",
      desc: "Combined my piano sheet music YouTube channel with IT skills. I planned a sheet music request system and analyzed channel data, integrating music with business analysis to win this award."
    }
  },
  {
    zh: { role: "資訊科技 全國第一名", company: "2024 全民 e 化資訊運動會 (春季賽)", period: "2024" },
    en: { role: "National First Place (IT)", company: "2024 National E-Informatization Sports Meet", period: "2024" }
  },
  {
    zh: { role: "電子商務 全國第三名", company: "2024 全民 e 化資訊運動會 (春季賽)", period: "2024" },
    en: { role: "National Third Place (E-Commerce)", company: "2024 National E-Informatization Sports Meet", period: "2024" }
  },
  {
    zh: {
      role: "全國總決賽 第三名",
      company: "2023 MOS 世界盃 PowerPoint",
      period: "2023",
      desc: "參與微軟MOS世界杯大賽總決賽，當初高中時，曾加入校內商業簡報隊，學習簡報動畫製作、母片設計等，以及數據相關分析 ，最終參與此國際大賽國內賽，獲得全國第三名 ！"
    },
    en: {
      role: "Third Place",
      company: "2023 MOS World Championship PowerPoint",
      period: "2023",
      desc: "Participated in the Microsoft MOS World Championship National Final. Having joined the business presentation team in high school to learn animation, slide master design, and data analysis, I applied these skills to win 3rd place nationally!"
    }
  },
  {
    zh: { role: "高職綜整組 全國佳作", company: "2024 104 學檔徵稿競賽", period: "2024" },
    en: { role: "National Honorable Mention", company: "2024 104 Academic Portfolio Competition", period: "2024" }
  },
  {
    zh: { role: "高中自述組 全國佳作", company: "2024 104 學檔徵稿競賽", period: "2024" },
    en: { role: "National Honorable Mention", company: "2024 104 Learning Portfolio Competition", period: "2024" }
  },
  {
    zh: { role: "餐飲產業組 第二名", company: "2023 全國高中職簡報競賽決賽", period: "2023" },
    en: { role: "Second Place", company: "2023 National High School Presentation", period: "2023" }
  }
];

export const Experience: React.FC<Props> = ({ lang }) => {
  return (
    <div id="experience" className="py-32 relative section-paper overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <FadeIn direction="left">
              <h2 className="text-2xl font-bold mb-3 font-serif text-fcu-ink flex items-center">
                <span className="w-2 h-8 bg-brand-500 mr-4 rounded-full"></span>
                {lang === 'zh' ? '工作經驗' : 'Work Experience'}
              </h2>
              <p className="text-fcu-muted mb-12 ml-6 text-sm">
                {lang === 'zh' ? '藉由職場實習，提前接觸職場文化' : 'Gaining early exposure to workplace culture through internships.'}
              </p>
            </FadeIn>

            <div className="space-y-12 pl-3 border-l border-fcu-line ml-1">
              {workHistory.map((job, index) => (
                <FadeIn key={index} direction="left" delay={index * 150} className="w-full">
                  <div className="relative pl-8 group">
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white border-2 border-brand-400 group-hover:bg-brand-500 group-hover:border-brand-500 transition-colors duration-300"></div>

                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-1.5">{job[lang].period}</span>
                      <h3 className="text-xl font-bold text-fcu-ink mb-1 group-hover:text-brand-500 transition-colors duration-300">{job[lang].role}</h3>
                      <p className="text-fcu-muted text-sm font-medium leading-relaxed mb-2">{job[lang].company}</p>
                      {job[lang].desc && (
                        <p className="text-fcu-muted text-sm leading-relaxed border-l-2 border-brand-500/20 pl-3 mt-1">
                          {job[lang].desc}
                        </p>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          <div>
            <FadeIn direction="right">
              <h2 className="text-2xl font-bold mb-3 font-serif text-fcu-ink flex items-center">
                <span className="w-2 h-8 bg-brand-400 mr-4 rounded-full"></span>
                {lang === 'zh' ? '競賽獲獎' : 'Honors & Awards'}
              </h2>
              <div className="mb-16"></div>
            </FadeIn>

            <div className="space-y-12 pl-3 border-l border-fcu-line ml-1">
              {awards.map((award, index) => (
                <FadeIn key={index} direction="right" delay={index * 100} className="w-full">
                  <div className="relative pl-8 group">
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white border-2 border-brand-400 group-hover:bg-brand-500 group-hover:border-brand-500 transition-colors duration-300"></div>

                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-1.5">{award[lang].period}</span>
                      <h3 className="text-xl font-bold text-fcu-ink mb-1 group-hover:text-brand-500 transition-colors duration-300">{award[lang].role}</h3>
                      <p className="text-fcu-muted text-sm font-medium leading-relaxed">{award[lang].company}</p>
                      {award[lang].desc && (
                        <p className="text-fcu-muted text-sm leading-relaxed border-l-2 border-brand-500/20 pl-3 mt-2 text-justify">
                          {award[lang].desc}
                        </p>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
