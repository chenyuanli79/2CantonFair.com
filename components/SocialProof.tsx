import React from 'react';
import { CheckCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

// Reusable WhatsApp Message Bubble Component
const ChatMessage: React.FC<{ 
  text: string; 
  isUser?: boolean; 
  time: string;
  senderName?: string;
  delay?: number;
}> = ({ text, isUser = false, time, senderName, delay = 0 }) => {
  const { dir } = useLanguage();
  
  // RTL adjustments for alignment
  const alignClass = isUser 
    ? (dir === 'rtl' ? 'items-start' : 'items-end') // User (Green)
    : (dir === 'rtl' ? 'items-end' : 'items-start'); // Other (White)

  return (
    <motion.div 
      initial={{ opacity: 0, x: isUser ? 20 : -20, scale: 0.9 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delay, duration: 0.4, type: "spring" }}
      className={`flex flex-col ${alignClass} mb-4 max-w-[90%]`}
    >
      {!isUser && senderName && (
        <span className="text-xs text-slate-500 ml-2 mb-1 font-medium">{senderName}</span>
      )}
      <div 
        className={`px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed relative ${
          isUser 
            ? 'bg-[#dcf8c6] text-slate-800 rounded-tr-none rtl:rounded-tr-2xl rtl:rounded-tl-none' 
            : 'bg-white text-slate-800 rounded-tl-none rtl:rounded-tl-2xl rtl:rounded-tr-none'
        }`}
      >
        <p>{text}</p>
        <div className="flex justify-end items-center gap-1 mt-1 opacity-60">
          <span className="text-[10px] uppercase font-medium">{time}</span>
          {isUser && <CheckCheck size={14} className="text-blue-500" />}
        </div>
        
        {/* Triangle Tail - Adjusted for RTL */}
        <div 
          className={`absolute top-0 w-3 h-3 ${
             isUser
              ? (dir === 'rtl' 
                  ? 'left-[-8px] bg-[#dcf8c6] [clip-path:polygon(0_0,100%_0,100%_100%)]' 
                  : 'right-[-8px] bg-[#dcf8c6] [clip-path:polygon(0_0,100%_0,0_100%)]')
              : (dir === 'rtl'
                  ? 'right-[-8px] bg-white [clip-path:polygon(0_0,100%_0,0_100%)]'
                  : 'left-[-8px] bg-white [clip-path:polygon(0_0,100%_0,100%_100%)]')
          }`}
        />
      </div>
    </motion.div>
  );
};

const SocialProof: React.FC = () => {
  const { t } = useLanguage();
  const reviews = t('social.reviews');

  return (
    <section className="py-24 bg-[#E5DDD5] relative overflow-hidden"> 
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
            <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md mb-6"
            >
                {[1,2,3,4,5].map(i => <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />)}
            </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-brand-navy mb-4">{t('social.title')}</h2>
          <p className="text-slate-600 text-lg">{t('social.desc')}</p>
        </div>

        {/* 
           Layout Change:
           Mobile/Tablet (< lg): Flexbox with horizontal scrolling (overflow-x-auto).
           Desktop (>= lg): Grid layout (3 columns).
        */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-12 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-8 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar">
          
          {reviews.map((review: any, index: number) => (
             <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className={`flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-auto snap-center bg-[#efe7dd] p-4 pt-12 rounded-3xl border border-slate-200/50 shadow-2xl relative ${index === 1 ? 'lg:mt-12' : ''}`}
              >
                {/* Phone Notch/Top Bar simulation */}
                <div className="absolute top-0 left-0 right-0 h-14 bg-white/50 backdrop-blur-sm rounded-t-3xl border-b border-slate-200/50 flex items-center px-4 justify-between z-10">
                     <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-300 overflow-hidden ring-2 ring-white">
                            <img src={`https://picsum.photos/100/100?random=${index + 1}`} alt="Client" />
                        </div>
                        <div>
                            <p className="font-bold text-sm text-slate-800">{review.name}</p>
                            <p className="text-[10px] text-brand-green font-medium">Online</p>
                        </div>
                     </div>
                </div>
                
                <div className="mt-6 space-y-4">
                    <ChatMessage isUser={false} text={review.msg1} time="09:15 AM" senderName={review.name.split(' ')[0]} delay={0.2} />
                    <ChatMessage isUser={true} text={review.reply} time="09:16 AM" delay={0.4} />
                    <ChatMessage isUser={false} text={review.msg2} time="09:18 AM" senderName={review.name.split(' ')[0]} delay={0.6} />
                </div>
              </motion.div>
          ))}

        </div>

        {/* Swipe Hint for Mobile */}
        <div className="lg:hidden flex items-center justify-center gap-2 mt-2 text-slate-400 text-sm animate-pulse">
            <span>&larr; Swipe to see more &rarr;</span>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;