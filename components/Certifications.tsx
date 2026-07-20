import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

interface CertItem {
  zh: string;
  en: string;
  image?: string;
}

interface CertCategory {
  title: { zh: string; en: string };
  items: CertItem[];
}

interface SelectedCert {
  url: string;
  title: string;
}

const certCategories: CertCategory[] = [
  {
    title: { zh: "Information Security & AI", en: "Information Security & AI" },
    items: [
      { zh: "Cisco Certified Support Technician Cybersecurity 思科國際認證", en: "Cisco Certified Support Technician Cybersecurity" },
      { zh: "國家經濟部頒發 - iPas AI應用規劃師初級合格", en: "MOEA iPas AI Application Planner - Primary Level Certification" },
      { zh: "Microsoft Certified: Azure AI Fundamentals (AI-900) 國際原廠認證", en: "Microsoft Certified: Azure AI Fundamentals (AI-900)" },
      { zh: "GLAD Artificial Intelligence Literacy 國際認證", en: "GLAD Artificial Intelligence Literacy" }
    ]
  },
  {
    title: { zh: "Systems, Network & Cloud", en: "Systems, Network & Cloud" },
    items: [
      { zh: "TQC 專業 Linux 系統管理工程師認證", en: "TQC Professional Linux System Administrator" },
      { zh: "TQC 專業 Linux 網路管理工程師認證", en: "TQC Professional Linux Network Administrator" },
      { zh: "TQC Linux 系統管理 - 專業級", en: "TQC Linux System Administration Professional" },
      { zh: "TQC Linux 網路管理 - 專業級", en: "TQC Linux Network Management Professional" },
      { zh: "TQC 雲端服務商務人員認證", en: "TQC Cloud Service Commerce Personnel" },
      { zh: "TQC 雲端技術及網路服務 - 專業級", en: "TQC Cloud Technology and Internet Services Professional" },
      { zh: "TQC 專業行動裝置應用工程師認證", en: "TQC Professional Mobile Applications Engineer" },
      { zh: "TQC 行動裝置應用 - 專業級", en: "TQC Mobile Device Application Professional" },
      { zh: "TQC 行動商務人員認證", en: "TQC Mobile Commerce Personnel" },
      { zh: "TQC 基礎商務人員認證", en: "TQC Fundamentals Commerce Professional" },
      { zh: "MOCC Information Technology (ICT) 資訊技術認證", en: "MOCC Information Technology (ICT)" }
    ]
  },
  {
    title: { zh: "Programming & Design", en: "Programming & Design" },
    items: [
      { zh: "ITS Python 國際認證", en: "IT Specialist Python (Certiport)" },
      { zh: "TQC+ 網頁程式設計 (HTML5) - 專業級", en: "TQC Plus Webpage Program Design (HTML5)" },
      { zh: "Adobe Certified Professional Visual Design Using Photoshop", en: "Adobe Certified Professional Visual Design Using Photoshop" },
      { zh: "Adobe Certified Professional Digital Video Using Premiere Pro", en: "Adobe Certified Professional Digital Video Using Premiere Pro" },
      { zh: "Adobe Certified Professional in Video Design", en: "Adobe Certified Professional in Video Design" },
      { zh: "Microsoft Office Specialist (MOS) PowerPoint 2016", en: "Microsoft Office Specialist PowerPoint 2016" },
      { zh: "TQC PowerPoint 2016 進階級", en: "TQC PowerPoint 2016 Advanced" },
      { zh: "GLAD Business Application Professionals - Word", en: "GLAD Documents Using Microsoft Word" },
      { zh: "GLAD Business Application Professionals - PowerPoint", en: "GLAD Presentations Using Microsoft PowerPoint" },
      { zh: "MOCC App Inventor 程式開發認證", en: "MOCC App Inventor" }
    ]
  },
  {
    title: { zh: "National Licenses & Others", en: "National Licenses & Others" },
    items: [
      { zh: "交通部民用航空局 遙控無人機普通操作證", en: "CAA Remote Pilot Certificate - Ordinary" },
      { zh: "美國聯邦航空總署 (FAA) TRUST 休閒無人機安全認證", en: "FAA The Recreational UAS Safety Test (TRUST)" },
      { zh: "中華民國乙級電腦軟體應用國家技術士", en: "ROC Level B technician for Computer Software Application" },
      { zh: "中華民國丙級電腦軟體應用國家技術士", en: "ROC Level C technician for Computer Software Application" },
      { zh: "中華民國丙級電腦硬體裝修國家技術士", en: "ROC Level C technician for Computer Hardware Fabrication" },
      { zh: "NCC 國家通訊傳播委員會業餘無線電人員執照", en: "NCC Amateur Radio Personnel License" },
      { zh: "GLAD 資訊類專業英文詞彙 (ICT) 專家級", en: "GLAD Professional Vocabulary Quotient (ICT)" },
      { zh: "GEPT 全民英檢 初級", en: "GEPT (Elementary)" },
      { zh: "Yamaha 鋼琴認證 8 級", en: "Yamaha Grade Examination 8th Grade (Piano)" }
    ]
  }
];

export const Certifications: React.FC<Props> = ({ lang }) => {
  const [selectedCert, setSelectedCert] = useState<SelectedCert | null>(null);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedCert]);

  return (
    <div className="py-32 section-paper border-t border-fcu-line relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn>
          <h2 className="text-3xl font-bold mb-4 text-center font-serif text-fcu-ink">
            {lang === 'zh' ? '專業證照' : 'Certifications'}
          </h2>
          <p className="text-center text-fcu-muted max-w-2xl mx-auto mb-16">
            {lang === 'zh' ? '持續進修自己，讓知識和技術更加精進' : 'Continuously pursuing education to refine knowledge and technical skills.'}
          </p>
        </FadeIn>

        <div className="relative pl-3 border-l border-fcu-line ml-1">
          {certCategories.map((cat, catIdx) => (
            <FadeIn key={catIdx} delay={catIdx * 80}>
              <div className={`relative ${catIdx < certCategories.length - 1 ? 'mb-14' : ''}`}>
                <div className="absolute -left-[calc(0.75rem+5px)] top-1.5 w-3 h-3 rounded-full bg-brand-500 border-2 border-white shadow-sm z-10" />

                <div className="pl-8 mb-6">
                  <span className="text-xs font-semibold text-brand-500 uppercase tracking-widest">
                    {String(catIdx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl font-bold text-fcu-ink mt-1 font-serif">
                    {cat.title[lang]}
                  </h3>
                </div>

                <div className="space-y-0">
                  {cat.items.map((item, i) => (
                    <div key={i} className="relative pl-8 group">
                      <div className="absolute -left-[calc(0.75rem+3px)] top-[0.85rem] w-2 h-2 rounded-full bg-white border-2 border-brand-400 group-hover:bg-brand-500 group-hover:border-brand-500 transition-colors duration-300" />

                      {i < cat.items.length - 1 && (
                        <div className="absolute -left-[calc(0.75rem+2px)] top-[1.35rem] bottom-0 w-px bg-brand-500/15" />
                      )}

                      <div className="py-3 pr-2 border-b border-fcu-line/80 last:border-0 group-hover:pl-1 transition-all duration-300">
                        {item.image ? (
                          <button
                            type="button"
                            onClick={() => setSelectedCert({ url: item.image!, title: item[lang] })}
                            className="text-left text-sm md:text-base text-fcu-muted hover:text-brand-600 leading-relaxed underline underline-offset-4 decoration-brand-500/25 hover:decoration-brand-500 transition-colors"
                          >
                            {item[lang]}
                          </button>
                        ) : (
                          <p className="text-sm md:text-base text-fcu-muted group-hover:text-brand-800 leading-relaxed transition-colors">
                            {item[lang]}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {selectedCert && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center animate-in fade-in duration-300 w-screen h-[100dvh]"
          onClick={() => setSelectedCert(null)}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              src={selectedCert.url}
              className="w-full h-full object-cover blur-3xl opacity-30 scale-110"
              alt="bg"
            />
          </div>

          <div
            className="relative w-full h-full md:max-w-3xl md:h-[90vh] md:rounded-2xl bg-black overflow-hidden shadow-2xl flex flex-col border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-6 left-0 w-full z-20 px-6 flex justify-between items-center text-shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-800 border border-white/20 overflow-hidden flex-shrink-0">
                  <img src="assets/profile.jpg" className="w-full h-full object-cover" alt="avatar" />
                </div>
                <span className="text-white font-semibold text-sm drop-shadow-md pr-4 line-clamp-1">{selectedCert.title}</span>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-white/80 hover:text-white drop-shadow-md"
              >
                <X size={24} />
              </button>
            </div>
            <div className="relative flex-1 bg-black/50 flex items-center justify-center overflow-hidden">
              <img
                src={selectedCert.url}
                className="w-full h-full object-contain"
                alt={selectedCert.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x800/101010/FFF?text=Image+Not+Found';
                }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}
      <style>{`
        .text-shadow-md {
            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
};
