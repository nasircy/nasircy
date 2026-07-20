import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Youtube, Instagram, Mail, Camera } from 'lucide-react';
import type { Language } from '../types';
import { IPLookup } from './IPLookup';

interface Props {
  lang: Language;
}

export const Footer: React.FC<Props> = ({ lang }) => {
  return (
    <footer className="bg-brand-800 border-t border-brand-900 py-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <p className="text-sm text-white/80 font-medium tracking-wide">
              Copyright © 2026 Nasir. All Rights Reserved.
            </p>
            <IPLookup lang={lang} />
          </div>

          <div className="flex space-x-8">
            <a href="https://www.linkedin.com/in/nasirlincy" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/nasircy" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Github size={20} />
            </a>
            <a href="https://www.youtube.com/@jimmypiano" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Youtube size={20} />
            </a>
            <a href="https://instagram.com/hayashiiii__" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Instagram size={20} />
            </a>
            <Link to="/photography" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Camera size={20} />
            </Link>
            <a href="mailto:hi@nasirlin.net" className="text-white/70 hover:text-white transition-colors duration-300 hover:scale-110 transform">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
