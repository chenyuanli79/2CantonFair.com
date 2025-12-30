import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

// Real flags using CDN
const FLAGS = [
  { code: 'US', label: 'USA', img: 'https://flagcdn.com/w80/us.png' },
  { code: 'DE', label: 'Germany', img: 'https://flagcdn.com/w80/de.png' },
  { code: 'GB', label: 'UK', img: 'https://flagcdn.com/w80/gb.png' },
  { code: 'AU', label: 'Australia', img: 'https://flagcdn.com/w80/au.png' },
  { code: 'AE', label: 'UAE', img: 'https://flagcdn.com/w80/ae.png' },
  { code: 'CA', label: 'Canada', img: 'https://flagcdn.com/w80/ca.png' },
  { code: 'FR', label: 'France', img: 'https://flagcdn.com/w80/fr.png' },
];

const TrustBar: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-white border-b border-slate-100 py-10 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-slate-500 uppercase text-xs tracking-[0.2em] font-bold mb-8"
        >
          {t('trust.label')}
        </motion.p>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
          {FLAGS.map((country, index) => (
            <motion.div 
              key={country.code} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.15, filter: 'grayscale(0%)', y: -5 }}
              className="flex flex-col items-center gap-3 group cursor-default grayscale opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-white border-2 border-slate-100 overflow-hidden shadow-sm group-hover:shadow-lg group-hover:border-brand-navy/20 transition-all">
                <img src={country.img} alt={country.label} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-brand-navy transition-colors">
                {country.label}
              </span>
            </motion.div>
          ))}
          
          <div className="h-10 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent hidden md:block mx-4"></div>

          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.5 }}
             whileHover={{ scale: 1.05 }}
             className="flex items-center gap-4 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100"
          >
             <div className="flex -space-x-3 rtl:space-x-reverse">
                {[1,2,3].map(i => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative shadow-sm">
                        <img src={`https://picsum.photos/50/50?random=${i}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                ))}
             </div>
             <div className="text-left rtl:text-right">
                 <p className="text-sm font-extrabold text-brand-navy">{t('trust.buyers')}</p>
                 <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wide">{t('trust.served')}</p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;