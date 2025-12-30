import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO } from '../constants';
import { useLanguage } from '../LanguageContext';

const FloatingAction: React.FC = () => {
  const { t, dir } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only show the floating button after scrolling past the Hero section (approx 500px)
      // This prevents cluttering the screen when the main CTA is already visible
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setShowTooltip(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Auto-show tooltip occasionally on desktop
    const timer = setTimeout(() => {
      if (window.scrollY > 500) setShowTooltip(true);
    }, 8000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className={`fixed bottom-6 z-50 flex flex-col gap-3 ${dir === 'rtl' ? 'left-4 md:left-8 items-start' : 'right-4 md:right-8 items-end'}`}>
          
          {/* Tooltip - Desktop Only */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div 
                initial={{ opacity: 0, x: dir === 'rtl' ? -20 : 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`hidden md:block bg-white px-4 py-3 rounded-2xl shadow-xl border border-slate-100 max-w-[250px] relative ${dir === 'rtl' ? 'rounded-bl-none origin-bottom-left' : 'rounded-br-none origin-bottom-right'}`}
              >
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    setShowTooltip(false);
                  }}
                  className={`absolute -top-2 bg-slate-200 rounded-full p-0.5 hover:bg-slate-300 ${dir === 'rtl' ? '-right-2' : '-left-2'}`}
                >
                  <X size={12} className="text-slate-600" />
                </button>
                <p className="text-sm text-slate-700 font-medium leading-tight">
                  {t('floating.tooltip')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.a
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center bg-brand-green hover:bg-brand-greenHover text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full"
          >
            {/* Mobile/Tablet Design: Compact Circle */}
            <div className="flex md:hidden w-12 h-12 items-center justify-center rounded-full relative">
                 <span className="absolute w-full h-full rounded-full bg-brand-green opacity-30 animate-ping"></span>
                 <MessageCircle size={24} fill="currentColor" className="relative z-10" />
            </div>

            {/* Desktop Design: Wide Pill with Text */}
            <div className="hidden md:flex items-center gap-3 px-6 py-3.5">
                <MessageCircle size={24} fill="currentColor" />
                <span className="font-bold text-base tracking-wide whitespace-nowrap">
                   {t('header.cta')}
                </span>
                <ArrowRight size={18} className={`transition-transform duration-300 ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </div>
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FloatingAction;