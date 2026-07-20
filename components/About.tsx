import React, { useState, useEffect } from 'react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

const Typewriter = ({ text, delay = 0, speed = 40 }: { text: string; delay?: number; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayedText(text.slice(0, i));
        i++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, started, speed]);

  return (
    <span className="inline-block">
      {displayedText}
      <span className={`inline-block w-[2px] h-[1em] align-middle bg-brand-500 ml-1 ${isDone ? 'animate-pulse opacity-50' : 'animate-pulse'}`}></span>
    </span>
  );
};

export const About: React.FC<Props> = ({ lang }) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, [lang]);

  return (
    <div id="about" className="py-24 relative section-cream">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto pl-4 md:pl-8 story-border">
          <FadeIn delay={0} threshold={0.5}>
            <div className="flex items-center gap-3 mb-8">
              <span className="section-label">
                 01 — {lang === 'zh' ? '關於我' : 'About Me'}
              </span>
            </div>
          </FadeIn>
          
          <div className="relative min-h-[200px] text-brand-800">
            {lang === 'zh' ? (
              <div key={`zh-${key}`} className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-bold text-fcu-ink font-serif leading-tight">
                  <Typewriter text="嗨，我是 Nasir。" delay={200} speed={50} />
                </h3>
                <FadeIn delay={1200} direction="up" className="leading-relaxed text-lg font-light text-brand-800">
                  <p>
                    我不只是北商大資管系的學生，更是一位喜歡將<span className="text-brand-500 font-medium">「繁瑣工作自動化」</span>的懶人創造者。
                  </p>
                </FadeIn>

                <FadeIn delay={1600} direction="up" className="leading-relaxed text-lg font-light text-fcu-muted text-justify">
                  <p>
                    從小對資訊抱有熱忱，從 Google 查詢時代轉向 AI 世代，面對學習與獲取資訊方式的改變，我始終一直持續 Update 我的資訊專業能力。時代轉變，像是 DOS 轉變成 Windows 一樣，很多東西懂需要重新學，這個資訊爆炸的世代，我不僅具備傳統電腦維修與程式設計能力，更擅長利用資訊解決企業的<span className="text-brand-500 font-medium">【痛點】</span>。
                  </p>
                  <p className="mt-4">
                    許多企業目前仍以人工方式處理專業技術工作，而我喜歡發揮想像力，將流程與資訊系統整合，讓原本緩慢的效率獲得大幅提升！
                  </p>
                </FadeIn>

                <FadeIn delay={2000} direction="up" className="leading-relaxed text-lg font-light text-fcu-muted">
                  <p>
                    而 Nasir 我不只對資訊感興趣，更斜槓於 <span className="text-brand-400 italic">攝影</span> 與 <span className="text-brand-400 italic">音樂</span>。跨域結合的思維，讓我能創造更多價值並發揮自身最大效益。
                  </p>
                </FadeIn>
              </div>
            ) : (
              <div key={`en-${key}`} className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-bold text-fcu-ink font-serif leading-tight">
                  <Typewriter text="Hi there, I'm Nasir." delay={200} speed={50} />
                </h3>

                <FadeIn delay={1200} direction="up" className="leading-relaxed text-lg font-light text-brand-800">
                   <p>
                     I'm not just an NTUB student—I'm a <span className="text-brand-500 font-medium">"Lazy Creator"</span> who loves turning tedious tasks into automated workflows.
                   </p>
                </FadeIn>

                <FadeIn delay={1600} direction="up" className="leading-relaxed text-lg font-light text-fcu-muted text-justify">
                   <p>
                     Passionate about tech since childhood, I have transitioned from the Google Search era to the AI generation. Facing changes in how we learn and acquire information, I constantly update my professional IT capabilities. Just like the shift from DOS to Windows requiring relearning, in this information explosion era, I not only possess traditional hardware repair and programming skills but specialize in using IT to solve enterprise <span className="text-brand-500 font-medium">"Pain Points"</span>.
                   </p>
                   <p className="mt-4">
                     While many businesses still rely on manual processes, I love using imagination to integrate information systems, drastically boosting efficiency!
                   </p>
                </FadeIn>

                <FadeIn delay={2000} direction="up" className="leading-relaxed text-lg font-light text-fcu-muted">
                   <p>
                     Beyond IT, I am a slasher—passionate about <span className="text-brand-400 italic">Photography</span> and <span className="text-brand-400 italic">Music</span>. This cross-disciplinary approach allows me to create unique value and maximize my potential.
                   </p>
                </FadeIn>
              </div>
            )}
          </div>

          <FadeIn delay={2200}>
            <div className="pt-6 border-t border-fcu-line flex items-center gap-4">
               <div className="h-px w-12 bg-brand-400"></div>
               <span className="font-serif italic text-fcu-muted">Nasir Lin</span>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
};
