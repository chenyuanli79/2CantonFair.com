import React, { useState, useRef } from 'react';
import { MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CONTACT_INFO, IMAGES, FALLBACK_IMAGES } from '../constants';
import { useLanguage } from '../LanguageContext';

const Hero: React.FC = () => {
  const { t, dir } = useLanguage();
  const [imgSrc, setImgSrc] = useState(IMAGES.heroBg);
  const ref = useRef(null);
  
  // Parallax Effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleImageError = () => {
    if (imgSrc !== FALLBACK_IMAGES.heroBg) {
      setImgSrc(FALLBACK_IMAGES.heroBg);
    }
  };

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-brand-navy">
      {/* Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
         <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
         >
           <img
              src={imgSrc}
              alt="Canton Fair Venue"
              className="w-full h-full object-cover"
              onError={handleImageError}
           />
         </motion.div>
      </motion.div>

      {/* Dynamic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-brand-navy/50 to-brand-navy/90 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center max-w-5xl pt-28 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-green font-medium text-sm mb-6 md:mb-8 tracking-wide shadow-lg"
          >
            {t('hero.badge')}
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight drop-shadow-2xl tracking-tight">
            {t('hero.headline')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-green-400 to-brand-green animate-pulse-slow">
              {t('hero.headlineHighlight')}
            </span>
          </h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-2xl text-slate-200 mb-8 md:mb-12 font-light max-w-3xl mx-auto leading-relaxed"
        >
          {t('hero.subheadline')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          <a
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 bg-brand-green text-white text-lg md:text-xl px-8 py-4 md:px-10 md:py-5 rounded-full font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,211,102,0.6)] ring-4 ring-brand-green/20"
          >
            {/* Shimmer Effect */}
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-shimmer" />

            <MessageCircle size={28} className="relative z-10" />
            <span className="relative z-10">{t('hero.cta')}</span>
            <ArrowRight className={`relative z-10 transition-transform ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
          </a>
          
          <motion.p 
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-sm text-slate-300 flex items-center gap-2 font-medium"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span>{t('hero.responseTime')}</span>
          </motion.p>
        </motion.div>

        {/* Quick features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 md:mt-16 flex flex-wrap justify-center gap-3 md:gap-12 text-white/90 font-medium"
        >
          {t('hero.features').map((feature: string, idx: number) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              className="flex items-center gap-2 bg-white/10 px-4 py-2 md:px-6 md:py-3 text-sm md:text-base rounded-full backdrop-blur-sm border border-white/10 transition-colors cursor-default shadow-lg"
            >
              <CheckCircle size={16} className="text-brand-green" /> {feature}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;