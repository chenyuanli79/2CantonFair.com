import React, { useState } from 'react';
import { IMAGES, CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    // ADDED: pb-24 to create space for the Floating Action Button
    <footer className="bg-brand-navy text-white pt-16 pb-24 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-full overflow-hidden flex items-center justify-center">
                {!imgError ? (
                  <img 
                    src={IMAGES.logo} 
                    alt="Withyou Trip Logo" 
                    className="w-full h-full object-cover" 
                    onError={() => setImgError(true)}
                  />
                ) : (
                   <div className="w-full h-full bg-brand-red flex items-center justify-center">
                     <span className="text-white font-bold text-sm">W</span>
                   </div>
                )}
              </div>
              <span className="font-bold text-xl">Withyou Trip</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-bold text-lg mb-4">{t('footer.contact')}</h3>
            <div className="flex items-start gap-3 text-slate-300">
              <MapPin size={20} className="shrink-0 mt-1 text-brand-green" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Phone size={20} className="shrink-0 text-brand-green" />
              <span dir="ltr">{CONTACT_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Mail size={20} className="shrink-0 text-brand-green" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
            </div>
          </div>

          {/* Legal Column */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-4">{t('footer.legal')}</h3>
            <p className="text-slate-400 text-sm">
              License: {CONTACT_INFO.license}
            </p>
            <p className="text-slate-400 text-sm">
              Withyou Trip Service Co., Ltd.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; 2025 2CantonFair.com. {t('footer.rights')}</p>
          <div className="flex gap-4">
            <span>{t('footer.privacy')}</span>
            <span>{t('footer.terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;