import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Camera, X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import type { Language } from '../types';
import { FadeIn } from './FadeIn';

interface Props {
  lang: Language;
}

interface Album {
  id: string;
  folderName: string;
  title: { zh: string; en: string };
  coverImage: string;
  photos: string[];
  desc: { zh: string; en: string };
}

const albums: Album[] = [
  {
    id: '1',
    folderName: 'Landscape',
    title: { zh: "風景", en: "Landscape" },
    coverImage: "photo5.jpg",
    photos: ["photo1.jpg", "photo2.jpg", "photo3.jpg", "photo4.jpg", "photo5.jpg", "photo7.jpg", "photo12.jpg", "photo14.jpg", "photo16.jpg", "photo17.jpg", "photo18.jpg", "photo21.jpg", "photo22.jpg"],
    desc: { zh: "圓山隨手拍風景。", en: "Casual scenic snapshots at Yuanshan." }
  },
  {
    id: '2',
    folderName: 'Other',
    title: { zh: "隨手記錄", en: "Daily Snapshots" },
    coverImage: "photo4.jpg",
    photos: ["photo4.jpg", "photo5.jpg", "photo6.jpg"],
    desc: { zh: "日常生活的隨手記錄。", en: "Everyday moments casually captured." }
  },
];

const getPhotoPath = (folder: string, file: string) => `/album/${folder}/${file}`;

const AlbumCard: React.FC<{ album: Album; lang: Language; onClick: () => void }> = ({ album, lang, onClick }) => {
  const [currentCoverIndex, setCurrentCoverIndex] = useState(0);

  useEffect(() => {
    if (album.photos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentCoverIndex((prev) => (prev + 1) % album.photos.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [album.photos]);

  const currentImage = album.photos[currentCoverIndex];

  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer aspect-square rounded-2xl overflow-hidden bg-white border border-fcu-line transition-all duration-500 hover:border-brand-500/30 hover:shadow-xl"
    >
      <div className="absolute inset-0">
        <>
          <img
            key={currentImage}
            src={getPhotoPath(album.folderName, currentImage)}
            alt={album.title[lang]}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-all duration-700 animate-in fade-in zoom-in-105 opacity-80 group-hover:opacity-100"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/600x600/101010/FFF?text=No+Image';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
        </>
      </div>
      <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-2xl font-bold text-white font-serif mb-1">{album.title[lang]}</h3>
        <p className="text-sm text-gray-300 line-clamp-2 mb-3">{album.desc[lang]}</p>
        <div className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-brand-500">
          {lang === 'zh' ? '觀看故事' : 'View Story'}
        </div>
      </div>
    </div>
  );
};

export const Photography: React.FC<Props> = ({ lang }) => {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const storyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const STORY_DURATION = 5000;

  const openAlbum = (album: Album) => {
    setSelectedAlbum(album);
    setCurrentPhotoIndex(0);
    setIsPaused(false);
  };

  const closeAlbum = () => {
    setSelectedAlbum(null);
    if (storyTimerRef.current) clearTimeout(storyTimerRef.current);
  };

  const nextPhoto = () => {
    if (!selectedAlbum) return;
    if (currentPhotoIndex < selectedAlbum.photos.length - 1) {
      setCurrentPhotoIndex(prev => prev + 1);
    } else {
      closeAlbum();
    }
  };

  const prevPhoto = () => {
    if (currentPhotoIndex > 0) {
      setCurrentPhotoIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    if (!selectedAlbum || isPaused) return;
    if (storyTimerRef.current) clearTimeout(storyTimerRef.current);
    storyTimerRef.current = setTimeout(() => {
      nextPhoto();
    }, STORY_DURATION);
    return () => { if (storyTimerRef.current) clearTimeout(storyTimerRef.current); };
  }, [selectedAlbum, currentPhotoIndex, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedAlbum) return;

      if (e.key === 'Escape') closeAlbum();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === ' ') setIsPaused(prev => !prev);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAlbum, currentPhotoIndex]);

  useEffect(() => {
    if (selectedAlbum) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedAlbum]);

  return (
    <div id="photography" className="py-32 section-cream relative min-h-screen">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4 justify-center">
            <Camera size={20} className="text-brand-500" />
            <span className="section-label">
              GALLERY
            </span>
          </div>
          <h2 className="text-3xl font-bold text-center font-serif text-fcu-ink mb-4">
            {lang === 'zh' ? '攝影作品' : 'Photography'}
          </h2>
          <p className="text-center text-fcu-muted max-w-2xl mx-auto mb-16">
            {lang === 'zh'
              ? '藉由北漂男子的相機，隨手拍下並記錄日常每一個隱藏的美😍'
              : 'Through the camera of a northern drifter, casually capturing every hidden beauty of daily life 😍'}
          </p>
        </FadeIn>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album, idx) => (
            <FadeIn key={album.id} delay={idx * 100}>
              <AlbumCard album={album} lang={lang} onClick={() => openAlbum(album)} />
            </FadeIn>
          ))}
        </div>
      </div>
      {selectedAlbum && createPortal(
        <div className="fixed inset-0 z-[9999] bg-black/95 flex items-start md:items-center justify-center animate-in fade-in duration-300 w-screen h-[100dvh] overflow-y-auto p-3 md:p-0">
          <>
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  key={`bg-${currentPhotoIndex}`}
                  src={getPhotoPath(selectedAlbum.folderName, selectedAlbum.photos[currentPhotoIndex])}
                  className="w-full h-full object-cover blur-3xl opacity-30 scale-110 transition-opacity duration-1000"
                  alt="bg"
                />
              </div>
              <div className="absolute inset-0 pointer-events-none bg-white/[0.02] backdrop-blur-[1.5px]" />
              <div className="absolute inset-0 pointer-events-none marble-overlay opacity-25" />
              <div className="relative w-full h-full md:max-w-3xl md:h-[90vh] md:rounded-2xl bg-black overflow-hidden shadow-2xl flex flex-col border border-white/10">
                <div className="absolute top-0 left-0 w-full z-20 flex gap-1 p-2 pt-4 md:pt-2">
                  {selectedAlbum.photos.map((_, idx) => (
                    <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-white transition-all ease-linear ${idx < currentPhotoIndex ? 'w-full duration-0' :
                          idx === currentPhotoIndex ? (isPaused ? 'w-[var(--progress)]' : 'w-full') :
                            'w-0 duration-0'
                          }`}
                        style={{
                          transitionDuration: idx === currentPhotoIndex && !isPaused ? `${STORY_DURATION}ms` : '0ms'
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="absolute top-6 left-0 w-full z-20 px-4 flex justify-between items-center text-shadow-md">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-800 border border-white/20 overflow-hidden">
                      <img src={getPhotoPath(selectedAlbum.folderName, selectedAlbum.coverImage)} className="w-full h-full object-cover" alt="avatar" />
                    </div>
                    <span className="text-white font-semibold text-sm drop-shadow-md">{selectedAlbum.title[lang]}</span>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setIsPaused(!isPaused)} className="text-white/80 hover:text-white drop-shadow-md">
                      {isPaused ? <Play size={20} /> : <Pause size={20} />}
                    </button>
                    <button onClick={closeAlbum} className="text-white/80 hover:text-white drop-shadow-md">
                      <X size={24} />
                    </button>
                  </div>
                </div>
                <div className="relative flex-1 bg-black/50 flex items-center justify-center overflow-hidden">
                  <img
                    key={`${selectedAlbum.id}-${currentPhotoIndex}`}
                  src={getPhotoPath(selectedAlbum.folderName, selectedAlbum.photos[currentPhotoIndex])}
                  className={`w-full h-full object-contain animate-story-zoom ${isPaused ? '[animation-play-state:paused]' : ''}`}
                  alt="story"
                  decoding="async"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/600x800/101010/FFF?text=Image+Not+Found';
                    }}
                  />
                  <div className="absolute inset-0 flex z-10">
                    <div className="w-1/3 h-full cursor-pointer" onClick={prevPhoto}></div>
                    <div className="w-1/3 h-full cursor-pointer" onClick={() => setIsPaused(!isPaused)}></div>
                    <div className="w-1/3 h-full cursor-pointer" onClick={nextPhoto}></div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
                    className="absolute left-4 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md text-white/90 hover:bg-white/20 hover:text-white transition hidden md:block"
                    disabled={currentPhotoIndex === 0}
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
                    className="absolute right-4 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md text-white/90 hover:bg-white/20 hover:text-white transition hidden md:block"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </>
        </div>,
        document.body
      )}

      <style>{`
        @keyframes story-zoom {
            0% { transform: scale(1); }
            100% { transform: scale(1.05); } 
        }
        .animate-story-zoom {
            animation: story-zoom 6s ease-out forwards;
        }
        .text-shadow-md {
            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }
        .marble-overlay {
            background-image:
              radial-gradient(circle at 20% 18%, rgba(255,255,255,0.16), transparent 38%),
              radial-gradient(circle at 78% 12%, rgba(255,255,255,0.12), transparent 34%),
              radial-gradient(circle at 34% 82%, rgba(255,255,255,0.12), transparent 36%),
              linear-gradient(112deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 52%, rgba(255,255,255,0.06) 100%);
            mix-blend-mode: screen;
        }
      `}</style>
    </div>
  );
};
