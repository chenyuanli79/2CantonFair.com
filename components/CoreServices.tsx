import React from 'react';
import { BedDouble, Car, Languages, ArrowRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import { CONTACT_INFO } from '../constants';

const cardVariants: Variants = {
  offscreen: { opacity: 0, y: 50 },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.4, duration: 0.8 }
  }
};

const iconVariants: Variants = {
  hover: { scale: 1.2, rotate: 10, transition: { type: "spring", stiffness: 300 } }
};

const CoreServices: React.FC = () => {
  const { t, dir } = useLanguage();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-navy/5 rounded-full blur-3xl opacity-60" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-3xl opacity-60" />
        </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
                <span className="px-4 py-1.5 rounded-full bg-slate-100 text-brand-navy font-semibold text-xs tracking-wider uppercase">
                    {t('services.label')}
                </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 tracking-tight"
            >
            {t('services.title')}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 leading-relaxed"
            >
                {t('services.desc')}
            </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.2 }}
        >
          {/* Service 1: Hotels */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
            className="group p-8 md:p-10 rounded-3xl bg-white border border-slate-100 shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-green/20 to-transparent rounded-bl-[100px] -mr-8 -mt-8 transition-all group-hover:scale-110 rtl:right-auto rtl:left-0 rtl:rounded-bl-none rtl:rounded-br-[100px] rtl:-ml-8 rtl:mr-0" />
            
            <motion.div 
                variants={iconVariants}
                className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-8 text-brand-green"
            >
              <BedDouble size={36} />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-green transition-colors">
                {t('services.hotel.title')}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {t('services.hotel.desc')}
            </p>
            <a 
              href={CONTACT_INFO.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center text-brand-green font-semibold text-sm opacity-0 transition-all duration-300 group-hover:opacity-100 ${dir === 'rtl' ? 'translate-x-4 group-hover:translate-x-0' : '-translate-x-4 group-hover:translate-x-0'}`}
            >
                {t('services.hotel.cta')} <ArrowRight size={16} className={`ml-2 ${dir === 'rtl' ? 'rotate-180 mr-2 ml-0' : ''}`} />
            </a>
          </motion.div>

          {/* Service 2: Transport */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
            className="group p-8 md:p-10 rounded-3xl bg-white border border-slate-100 shadow-xl transition-all duration-300 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-navy/10 to-transparent rounded-bl-[100px] -mr-8 -mt-8 transition-all group-hover:scale-110 rtl:right-auto rtl:left-0 rtl:rounded-bl-none rtl:rounded-br-[100px] rtl:-ml-8 rtl:mr-0" />

            <motion.div 
                variants={iconVariants}
                className="w-16 h-16 bg-brand-navy/10 rounded-2xl flex items-center justify-center mb-8 text-brand-navy"
            >
              <Car size={36} />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-navy/80 transition-colors">
                {t('services.transport.title')}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {t('services.transport.desc')}
            </p>
             <a 
               href={CONTACT_INFO.whatsapp} 
               target="_blank" 
               rel="noopener noreferrer"
               className={`flex items-center text-brand-navy font-semibold text-sm opacity-0 transition-all duration-300 group-hover:opacity-100 ${dir === 'rtl' ? 'translate-x-4 group-hover:translate-x-0' : '-translate-x-4 group-hover:translate-x-0'}`}
             >
                {t('services.transport.cta')} <ArrowRight size={16} className={`ml-2 ${dir === 'rtl' ? 'rotate-180 mr-2 ml-0' : ''}`} />
            </a>
          </motion.div>

          {/* Service 3: Translation */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
            className="group p-8 md:p-10 rounded-3xl bg-white border border-slate-100 shadow-xl transition-all duration-300 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-red/10 to-transparent rounded-bl-[100px] -mr-8 -mt-8 transition-all group-hover:scale-110 rtl:right-auto rtl:left-0 rtl:rounded-bl-none rtl:rounded-br-[100px] rtl:-ml-8 rtl:mr-0" />

            <motion.div 
                variants={iconVariants}
                className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-8 text-brand-red"
            >
              <Languages size={36} />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-red transition-colors">
                {t('services.translation.title')}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {t('services.translation.desc')}
            </p>
             <a 
               href={CONTACT_INFO.whatsapp} 
               target="_blank" 
               rel="noopener noreferrer"
               className={`flex items-center text-brand-red font-semibold text-sm opacity-0 transition-all duration-300 group-hover:opacity-100 ${dir === 'rtl' ? 'translate-x-4 group-hover:translate-x-0' : '-translate-x-4 group-hover:translate-x-0'}`}
             >
                {t('services.translation.cta')} <ArrowRight size={16} className={`ml-2 ${dir === 'rtl' ? 'rotate-180 mr-2 ml-0' : ''}`} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreServices;