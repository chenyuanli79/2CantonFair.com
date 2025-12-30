import React from 'react';
import { IMAGES } from '../constants';
import { ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

const WhyUs: React.FC = () => {
  const { t, dir } = useLanguage();
  return (
    <section className="py-24 bg-[#F8FAFC] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navy/5 text-brand-navy text-sm font-bold mb-6 border border-brand-navy/10">
              <ShieldCheck size={18} />
              <span>{t('whyUs.label')}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-8 leading-tight">
              {t('whyUs.title')} <br/>
              <span className="relative inline-block">
                {t('whyUs.titleHighlight')}
                <span className="absolute bottom-2 left-0 w-full h-3 bg-brand-green/30 -z-10 rounded-sm"></span>
              </span>
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                {t('whyUs.desc1')}
              </p>
              <p>
                {t('whyUs.desc2')}
              </p>
            </div>

            {/* No Booking Engine Explanation */}
            <div className={`mt-8 p-6 bg-white rounded-2xl border-l-4 border-brand-green shadow-sm ${dir === 'rtl' ? 'border-l-0 border-r-4' : ''}`}>
              <h3 className="font-bold text-brand-navy mb-2 text-lg">{t('whyUs.noBookingTitle')}</h3>
              <p className="text-slate-600 text-base italic">
                "{t('whyUs.noBookingDesc')}"
              </p>
            </div>

            <div className="mt-10 pt-10 border-t border-slate-200 flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-4 group cursor-default">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                        <HeartHandshake className="text-brand-red" size={28} />
                    </div>
                    <div>
                        <p className="font-bold text-brand-navy text-lg">{t('whyUs.card1.title')}</p>
                        <p className="text-sm text-slate-500">{t('whyUs.card1.desc')}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4 group cursor-default">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="text-brand-green" size={28} />
                    </div>
                    <div>
                        <p className="font-bold text-brand-navy text-lg">{t('whyUs.card2.title')}</p>
                        <p className="text-sm text-slate-500">{t('whyUs.card2.desc')}</p>
                    </div>
                </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 order-1 lg:order-2 perspective-1000"
          >
            <div className="relative group">
              <motion.div 
                animate={{ rotate: [3, 1, 3] }}
                transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -inset-4 bg-gradient-to-br from-brand-green/20 to-brand-navy/20 rounded-[2rem] z-0 blur-sm"
              ></motion.div>
              
              <motion.div
                whileHover={{ rotateY: 5, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative"
              >
                  <img 
                    src={IMAGES.teamPhoto}
                    alt="Withyou Trip Team in Guangzhou" 
                    className="relative z-10 rounded-[2rem] shadow-2xl w-full h-[500px] object-cover border-4 border-white"
                  />
                  
                  {/* Floating Elements */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className={`absolute bottom-8 z-20 bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl shadow-xl border border-white/50 max-w-xs animate-float ${dir === 'rtl' ? '-right-8' : '-left-8'}`}
                  >
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <p className="text-brand-navy font-bold text-sm">{t('whyUs.float1')}</p>
                    </div>
                  </motion.div>

                   <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className={`absolute top-8 z-20 bg-brand-navy text-white px-5 py-3 rounded-2xl shadow-xl border border-white/10 hidden md:block ${dir === 'rtl' ? '-left-8' : '-right-8'}`}
                  >
                     <p className="font-bold text-sm">{t('whyUs.float2')}</p>
                  </motion.div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyUs;