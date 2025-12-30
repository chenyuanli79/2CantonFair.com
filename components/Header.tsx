import React, { useState, useEffect } from 'react';
import { MessageCircle, Globe, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES, CONTACT_INFO } from '../constants';
import { useLanguage } from '../LanguageContext';
import { Language } from '../translations';

// Expanded list of languages - Top 15 trading languages + Traditional Chinese
const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'tc', label: '繁體中文' }, // Traditional Chinese
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'ar', label: 'العربية' },
  { code: 'ru', label: 'Русский' }, // Russian
  { code: 'de', label: 'Deutsch' }, // German
  { code: 'it', label: 'Italiano' }, // Italian
  { code: 'tr', label: 'Türkçe' },  // Turkish
  { code: 'ja', label: '日本語' },   // Japanese
  { code: 'ko', label: '한국어' },   // Korean
  { code: 'vi', label: 'Tiếng Việt' }, // Vietnamese
  { code: 'th', label: 'ไทย' },      // Thai
  { code: 'id', label: 'Indonesia' },
  { code: 'hi', label: 'हिन्दी' },
];

const Header: React.FC = () => {
  const { t, language, setLanguage, dir } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Find current language label
  const currentLangLabel = LANGUAGES.find(l => l.code === language)?.label || language;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 md:w-12 md:h-12 shadow-sm rounded-full overflow-hidden bg-white flex items-center justify-center relative select-none"
          >
            {!imgError && IMAGES.logo ? (
              <>
                <img 
                  src={IMAGES.logo} 
                  alt="Withyou Trip Logo" 
                  className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgError(true)}
                  style={{ display: imgLoaded ? 'block' : 'none' }} 
                />
                {!imgLoaded && (
                   <div className="absolute inset-0 bg-slate-100 animate-pulse" />
                )}
              </>
            ) : (
              <div className="w-full h-full bg-brand-red flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl font-sans">W</span>
              </div>
            )}
          </motion.div>
          <div className="flex flex-col">
            <span className={`font-bold text-xl leading-tight ${isScrolled ? 'text-brand-navy' : 'text-white'}`}>
              Withyou Trip
            </span>
            <span className={`text-[10px] uppercase tracking-wider ${isScrolled ? 'text-slate-500' : 'text-slate-200'}`}>
              {t('header.subtitle')}
            </span>
          </div>
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-2 md:gap-4">
          
          {/* Language Switcher - Clean Text Version */}
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full backdrop-blur-md transition-colors border ${
                isScrolled 
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' 
                  : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Globe size={16} />
              <span className="uppercase text-xs font-bold hidden sm:inline">{currentLangLabel}</span>
              <span className="uppercase text-xs font-bold sm:hidden">{language}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${showLangMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showLangMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.1 }}
                  // ADDED: max-h-80 overflow-y-auto to handle many languages
                  className={`absolute mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-1 max-h-80 overflow-y-auto custom-scrollbar ${
                    dir === 'rtl' ? 'left-0' : 'right-0'
                  }`}
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left rtl:text-right px-4 py-3 text-sm flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 ${
                        language === lang.code ? 'text-brand-green font-bold bg-slate-50' : 'text-slate-600'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {language === lang.code && <Check size={16} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA Button */}
          <motion.a 
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-brand-green hover:bg-brand-greenHover text-white px-5 py-2.5 rounded-full font-semibold shadow-lg transition-colors"
          >
            <MessageCircle size={20} fill="currentColor" className="text-white" />
            <span className="hidden sm:inline">{t('header.cta')}</span>
            <span className="sm:hidden">{t('header.ctaShort')}</span>
          </motion.a>
        </div>
      </div>
      
      {/* Overlay to close menu when clicking outside */}
      {showLangMenu && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => setShowLangMenu(false)}
        />
      )}
    </motion.header>
  );
};

export default Header;