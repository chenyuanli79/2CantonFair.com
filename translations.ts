export type Language = 'en' | 'es' | 'fr' | 'ar' | 'hi' | 'id' | 'pt' | 'ru' | 'de' | 'it' | 'ja' | 'ko' | 'tr' | 'vi' | 'th' | 'tc';

export const translations = {
  en: {
    header: {
      subtitle: "Your Local Partner in Guangzhou",
      cta: "Start WhatsApp Chat",
      ctaShort: "Chat"
    },
    hero: {
      badge: "🏆 #1 Trusted Agency for Canton Fair 2025",
      headline: "The Best Rooms Are Not Online.",
      headlineHighlight: "We Have The Keys.",
      subheadline: "Stop fighting the algorithms. Access exclusive offline inventory at Westin & Shangri-La that you won't find on Booking.com.",
      cta: "Check Availability via WhatsApp",
      responseTime: "Typical response time: < 5 mins",
      features: ["No Booking Fees", "Guaranteed Booking", "1-on-1 VIP Support"]
    },
    trust: {
      label: "Trusted by buyers from",
      buyers: "500+ Buyers",
      served: "Served Last Session"
    },
    services: {
      label: "Our Expertise",
      title: "Everything You Need for a Smooth Trip",
      desc: "Don't waste time figuring out logistics. Focus on your business deals while we handle the rest with local precision.",
      hotel: {
        title: "Exclusive Hotel Inventory",
        desc: "Don't pay OTA surge prices. We have block-booked rooms at the Westin, Shangri-La, and cost-effective business hotels near the complex.",
        cta: "Get Quote"
      },
      transport: {
        title: "Seamless Transport",
        desc: "Free Airport Pickup included with hotel bookings. Comfortable Buick GL8 business vans and private daily drivers available upon request.",
        cta: "Reserve Now"
      },
      translation: {
        title: "Sourcing & Translation",
        desc: "Native verified translators to help you negotiate better deals at the Fair. Factory visit arrangements and sourcing assistance.",
        cta: "Inquire Now"
      }
    },
    whyUs: {
      label: "Reliable & Local",
      title: "Why call ourselves",
      titleHighlight: "'Withyou'?",
      desc1: "Coming to China can be overwhelming. We are not just an agency; we are with you every step of the way.",
      desc2: "Unlike massive OTAs, we are real people based in Guangzhou. If you lose your passport, need a hospital, or just can't find the metro entrance, we are just a WhatsApp message away.",
      noBookingTitle: "Why don't we have a booking engine?",
      noBookingDesc: "Because algorithms can't negotiate the best deals for you or check if the hotel is truly foreigner-friendly. Our team does.",
      card1: {
        title: "We solve problems.",
        desc: "Not just booking rooms."
      },
      card2: {
        title: "Guangzhou Locals.",
        desc: "We know the hidden gems."
      },
      float1: "Welcome to Guangzhou!",
      float2: "Since 2015"
    },
    social: {
      title: "What Fellow Buyers Say",
      desc: "Real conversations from our last Canton Fair session.",
      reviews: [
        {
          name: "John (USA)",
          msg1: "Thank you! The hotel is amazing and close to the metro.",
          reply: "Enjoy the Canton Fair! Driver is waiting for you at the lobby.",
          msg2: "Perfect service. Will book again in October."
        },
        {
          name: "Sarah (UK)",
          msg1: "Hi, is it possible to get a translator for tomorrow?",
          reply: "Yes Sarah, we have an English/Chinese sourcing expert available.",
          msg2: "That was fast! Please book her."
        },
        {
          name: "Mohammed (UAE)",
          msg1: "The Westin price you gave is 30% cheaper than Booking.com. Is it real?",
          reply: "100% real. We have corporate agreements for the Fair.",
          msg2: "Sent the deposit. Thanks brother."
        }
      ]
    },
    footer: {
      desc: "Your trusted partner for Canton Fair business travel. We simplify your journey so you can focus on business.",
      contact: "Contact Us",
      legal: "Legal",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    },
    floating: {
      tooltip: "👋 Hi! I'm online. Looking for a hotel near the Fair?"
    }
  },
  es: {
    header: { subtitle: "Tu Socio Local en Guangzhou", cta: "Chat de WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agencia Confiable para la Feria de Cantón 2025", headline: "Las Mejores Habitaciones No Están Online.", headlineHighlight: "Tenemos Las Llaves.", subheadline: "Deja de pelear con los algoritmos. Accede a inventario exclusivo en Westin y Shangri-La que no encontrarás en Booking.com.", cta: "Ver Disponibilidad", responseTime: "Respuesta: < 5 mins", features: ["Sin Comisiones", "Reserva Garantizada", "Soporte VIP"] },
    trust: { label: "Confiado por compradores de", buyers: "500+ Compradores", served: "Atendidos Última Sesión" },
    services: { label: "Nuestra Experiencia", title: "Todo para un Viaje Fluido", desc: "No pierdas tiempo en logística. Concéntrate en tus negocios.", hotel: { title: "Inventario Hotelero", desc: "No pagues precios inflados. Habitaciones en Westin, Shangri-La.", cta: "Cotizar Ahora" }, transport: { title: "Transporte Sin Fisuras", desc: "Recogida gratuita en aeropuerto. Vans Buick GL8.", cta: "Reservar Ahora" }, translation: { title: "Traducción", desc: "Traductores nativos para negociar mejor.", cta: "Consultar" } },
    whyUs: { label: "Confiable y Local", title: "¿Por qué nos llamamos", titleHighlight: "'Withyou'?", desc1: "Estamos contigo (Withyou) en cada paso.", desc2: "Somos personas reales en Guangzhou.", noBookingTitle: "¿Por qué no tenemos motor de reservas?", noBookingDesc: "Porque los algoritmos no pueden negociar los mejores tratos ni verificar si el hotel realmente acepta extranjeros. Nuestro equipo sí.", card1: { title: "Resolvemos problemas.", desc: "No solo reservas." }, card2: { title: "Locales.", desc: "Conocemos joyas ocultas." }, float1: "¡Bienvenido!", float2: "Desde 2015" },
    social: { title: "Opiniones", desc: "Conversaciones reales.", reviews: [{ name: "Juan (ES)", msg1: "¡Gracias! Hotel increíble.", reply: "¡Disfruta!", msg2: "Servicio perfecto." }, { name: "Sara (MX)", msg1: "¿Traductor mañana?", reply: "Sí, tenemos experto.", msg2: "¡Rápido!" }, { name: "Carlos (CL)", msg1: "¿Precio real?", reply: "100% real.", msg2: "Gracias." }] },
    footer: { desc: "Tu socio de confianza.", contact: "Contacto", legal: "Legal", rights: "Derechos reservados.", privacy: "Privacidad", terms: "Términos" },
    floating: { tooltip: "👋 ¡Hola! ¿Buscas hotel?" }
  },
  fr: {
    header: { subtitle: "Votre Partenaire Local", cta: "Chat WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agence de Confiance", headline: "Les Meilleures Chambres Sont Cachées.", headlineHighlight: "Nous Avons Les Clés.", subheadline: "Oubliez Booking.com. Accédez à notre inventaire exclusif hors ligne au Westin et Shangri-La.", cta: "Voir Disponibilité", responseTime: "Réponse: < 5 mins", features: ["Pas de Frais", "Réservation Garantie", "Support VIP"] },
    trust: { label: "Approuvé par", buyers: "500+ Acheteurs", served: "Servis Dernièrement" },
    services: { label: "Expertise", title: "Voyage Sans Souci", desc: "Focus sur vos affaires.", hotel: { title: "Hôtels Exclusifs", desc: "Prix corporatifs Westin, Shangri-La.", cta: "Obtenir Devis" }, transport: { title: "Transport", desc: "Navettes gratuites aéroport.", cta: "Réserver" }, translation: { title: "Traduction", desc: "Traducteurs natifs.", cta: "Se Renseigner" } },
    whyUs: { label: "Fiable", title: "Pourquoi", titleHighlight: "'Withyou' ?", desc1: "Nous sommes avec vous.", desc2: "Vraies personnes à Guangzhou.", noBookingTitle: "Pourquoi pas de moteur de réservation ?", noBookingDesc: "Parce que les algorithmes ne peuvent pas négocier les meilleures offres ni vérifier si l'hôtel accepte vraiment les étrangers. Notre équipe le fait.", card1: { title: "Solutions.", desc: "Pas que des lits." }, card2: { title: "Locaux.", desc: "On connait tout." }, float1: "Bienvenue !", float2: "Depuis 2015" },
    social: { title: "Avis", desc: "Conversations réelles.", reviews: [{ name: "Pierre (FR)", msg1: "Super hôtel.", reply: "Profitez !", msg2: "Parfait." }, { name: "Sophie (BE)", msg1: "Traducteur ?", reply: "Oui dispo.", msg2: "Merci." }, { name: "Ahmed (MA)", msg1: "Prix réel ?", reply: "100% réel.", msg2: "Merci." }] },
    footer: { desc: "Votre partenaire.", contact: "Contact", legal: "Mentions", rights: "Droits réservés.", privacy: "Confidentialité", terms: "Conditions" },
    floating: { tooltip: "👋 Salut ! Cherchez un hôtel ?" }
  },
  ar: {
    header: { subtitle: "شريكك المحلي في قوانغتشو", cta: "دردشة واتساب", ctaShort: "دردشة" },
    hero: { badge: "🏆 الوكالة رقم 1 الموثوقة", headline: "أفضل الغرف ليست على الإنترنت.", headlineHighlight: "لدينا المفاتيح.", subheadline: "توقف عن البحث في المواقع. احصل على مخزون حصري في ويستن وشانغريلا لا تجده في Booking.com.", cta: "تحقق التوفر", responseTime: "الرد: < 5 دقائق", features: ["لا رسوم", "حجز مضمون", "دعم VIP"] },
    trust: { label: "موثوق من", buyers: "500+ مشتري", served: "خدمناهم مؤخراً" },
    services: { label: "خبرتنا", title: "رحلة سلسة", desc: "ركز على تجارتك.", hotel: { title: "فنادق حصرية", desc: "أسعار خاصة في ويستن.", cta: "احصل على عرض" }, transport: { title: "نقل", desc: "استقبال مطار مجاني.", cta: "احجز الآن" }, translation: { title: "ترجمة", desc: "مترجمون معتمدون.", cta: "استفسر الآن" } },
    whyUs: { label: "موثوق", title: "لماذا", titleHighlight: "'Withyou'؟", desc1: "نحن معك.", desc2: "أشخاص حقيقيون.", noBookingTitle: "لماذا لا يوجد حجز عبر الإنترنت؟", noBookingDesc: "لأن الخوارزميات لا تستطيع التفاوض على أفضل الصفقات أو التحقق مما إذا كان الفندق يرحب حقًا بالأجانب. فريقنا يفعل ذلك.", card1: { title: "نحل المشاكل.", desc: "ليس فقط حجز." }, card2: { title: "محليون.", desc: "نعرف المدينة." }, float1: "مرحباً!", float2: "منذ 2015" },
    social: { title: "أراء", desc: "محادثات حقيقية.", reviews: [{ name: "جون", msg1: "فندق رائع.", reply: "استمتع!", msg2: "خدمة ممتازة." }, { name: "سارة", msg1: "مترجم؟", reply: "متاح.", msg2: "شكراً." }, { name: "محمد", msg1: "سعر حقيقي؟", reply: "نعم 100%.", msg2: "شكراً أخي." }] },
    footer: { desc: "شريكك الموثوق.", contact: "اتصل", legal: "قانوني", rights: "محفوظة.", privacy: "الخصوصية", terms: "الشروط" },
    floating: { tooltip: "👋 مرحبًا! تبحث عن فندق؟" }
  },
  hi: {
    header: { subtitle: "गुआंगज़ौ में आपका साथी", cta: "व्हाट्सएप चैट", ctaShort: "चैट" },
    hero: { badge: "🏆 #1 विश्वसनीय एजेंसी", headline: "सबसे अच्छे कमरे ऑनलाइन नहीं हैं।", headlineHighlight: "चाबियाँ हमारे पास हैं।", subheadline: "एल्गोरिदम से लड़ना बंद करें। वेस्टिन और शांगरी-ला में विशेष इन्वेंट्री प्राप्त करें जो बुकिंग.कॉम पर नहीं मिलेगी।", cta: "उपलब्धता देखें", responseTime: "जवाब: < 5 मिनट", features: ["कोई फीस नहीं", "गारंटीड बुकिंग", "VIP सहायता"] },
    trust: { label: "भरोसेमंद", buyers: "500+ खरीदार", served: "पिछले सत्र में" },
    services: { label: "विशेषज्ञता", title: "सहज यात्रा", desc: "व्यापार पर ध्यान दें।", hotel: { title: "विशेष होटल", desc: "वेस्टिन में कमरे।", cta: "कोट प्राप्त करें" }, transport: { title: "परिवहन", desc: "मुफ्त पिकअप।", cta: "अभी बुक करें" }, translation: { title: "अनुवाद", desc: "मूल अनुवादक।", cta: "पूछताछ करें" } },
    whyUs: { label: "स्थानीय", title: "हम क्यों", titleHighlight: "'Withyou'?", desc1: "हम आपके साथ हैं।", desc2: "गुआंगज़ौ के लोग।", noBookingTitle: "ऑनलाइन बुकिंग क्यों नहीं?", noBookingDesc: "क्योंकि एल्गोरिदम आपके लिए सर्वोत्तम सौदों पर बातचीत नहीं कर सकते या यह जांच नहीं कर सकते कि होटल वास्तव में विदेशी-अनुकूल है या नहीं। हमारी टीम करती है।", card1: { title: "समस्या समाधान।", desc: "सिर्फ बुकिंग नहीं।" }, card2: { title: "स्थानीय।", desc: "हमें सब पता है।" }, float1: "स्वागत है!", float2: "2015 से" },
    social: { title: "समीक्षा", desc: "असली बातचीत।", reviews: [{ name: "राहुल", msg1: "होटल अच्छा है।", reply: "आनंद लें!", msg2: "बढ़िया।" }, { name: "सारा", msg1: "अनुवादक?", reply: "हाँ।", msg2: "धन्यवाद।" }, { name: "मोहम्मद", msg1: "सस्ती कीमत?", reply: "असली है।", msg2: "शुक्रिया।" }] },
    footer: { desc: "विश्वसनीय साथी।", contact: "संपर्क", legal: "कानूनी", rights: "सुरक्षित।", privacy: "गोपनीयता", terms: "शर्तें" },
    floating: { tooltip: "👋 नमस्ते! होटल चाहिए?" }
  },
  id: {
    header: { subtitle: "Mitra Lokal Guangzhou", cta: "Chat WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agen Terpercaya", headline: "Kamar Terbaik Tidak Ada Online.", headlineHighlight: "Kami Punya Kuncinya.", subheadline: "Berhenti melawan algoritma. Akses inventaris offline eksklusif di Westin & Shangri-La yang tidak ada di Booking.com.", cta: "Cek Ketersediaan", responseTime: "Respon: < 5 mnt", features: ["Tanpa Biaya", "Jaminan Booking", "Support VIP"] },
    trust: { label: "Dipercaya oleh", buyers: "500+ Pembeli", served: "Dilayani Terakhir" },
    services: { label: "Keahlian", title: "Perjalanan Lancar", desc: "Fokus bisnis.", hotel: { title: "Hotel Eksklusif", desc: "Kamar Westin murah.", cta: "Minta Penawaran" }, transport: { title: "Transportasi", desc: "Jemputan gratis.", cta: "Pesan Sekarang" }, translation: { title: "Penerjemah", desc: "Penerjemah asli.", cta: "Tanya Sekarang" } },
    whyUs: { label: "Lokal", title: "Mengapa", titleHighlight: "'Withyou'?", desc1: "Kami bersamamu.", desc2: "Orang lokal Guangzhou.", noBookingTitle: "Mengapa tidak ada booking online?", noBookingDesc: "Karena algoritma tidak dapat menegosiasikan penawaran terbaik atau memeriksa apakah hotel benar-benar ramah orang asing. Tim kami bisa.", card1: { title: "Solusi.", desc: "Bukan cuma booking." }, card2: { title: "Warga Lokal.", desc: "Tahu tempat bagus." }, float1: "Selamat Datang!", float2: "Sejak 2015" },
    social: { title: "Ulasan", desc: "Percakapan nyata.", reviews: [{ name: "Budi", msg1: "Hotel bagus.", reply: "Nikmati!", msg2: "Mantap." }, { name: "Siti", msg1: "Penerjemah?", reply: "Ada.", msg2: "Makasih." }, { name: "Rahman", msg1: "Harga asli?", reply: "100% asli.", msg2: "Trims." }] },
    footer: { desc: "Mitra terpercaya.", contact: "Kontak", legal: "Legal", rights: "Hak cipta.", privacy: "Privasi", terms: "Syarat" },
    floating: { tooltip: "👋 Hai! Cari hotel?" }
  },
  pt: {
    header: { subtitle: "Parceiro em Guangzhou", cta: "Chat WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agência Conf.", headline: "Os Melhores Quartos Não Estão Online.", headlineHighlight: "Nós Temos as Chaves.", subheadline: "Pare de lutar com algoritmos. Acesse inventário offline exclusivo no Westin e Shangri-La que você não encontra no Booking.com.", cta: "Ver Disponibilidade", responseTime: "Resposta: < 5 min", features: ["Sem Taxas", "Reserva Garantizada", "Suporte VIP"] },
    trust: { label: "Confiado por", buyers: "500+ Compradores", served: "Última Sessão" },
    services: { label: "Expertise", title: "Viagem Tranquila", desc: "Foque nos negócios.", hotel: { title: "Hotéis Exclusivos", desc: "Preços corporativos.", cta: "Pedir Cotação" }, transport: { title: "Transporte", desc: "Recepção grátis.", cta: "Reservar" }, translation: { title: "Tradução", desc: "Nativos.", cta: "Consultar" } },
    whyUs: { label: "Local", title: "Por que", titleHighlight: "'Withyou'?", desc1: "Estamos com você.", desc2: "Locais de Guangzhou.", noBookingTitle: "Por que sem motor de reservas?", noBookingDesc: "Porque algoritmos não conseguem negociar as melhores ofertas nem verificar se o hotel é realmente adequado para estrangeiros. Nossa equipe consegue.", card1: { title: "Soluções.", desc: "Não só quartos." }, card2: { title: "Locais.", desc: "Conhecemos tudo." }, float1: "Bem-vindo!", float2: "Desde 2015" },
    social: { title: "Opiniões", desc: "Conversas reais.", reviews: [{ name: "João", msg1: "Hotel top.", reply: "Aproveite!", msg2: "Perfeito." }, { name: "Maria", msg1: "Tradutor?", reply: "Sim.", msg2: "Rápido." }, { name: "Lucas", msg1: "Preço real?", reply: "100% real.", msg2: "Obrigado." }] },
    footer: { desc: "Parceiro confiável.", contact: "Contato", legal: "Legal", rights: "Reservados.", privacy: "Privacidade", terms: "Termos" },
    floating: { tooltip: "👋 Olá! Procurando hotel?" }
  },
  
  // ================= NEW LANGUAGES =================
  
  ru: {
    header: { subtitle: "Ваш партнер в Гуанчжоу", cta: "Чат WhatsApp", ctaShort: "Чат" },
    hero: { badge: "🏆 Агентство №1 Canton Fair", headline: "Лучших номеров нет онлайн.", headlineHighlight: "Ключи у нас.", subheadline: "Забудьте про Booking.com. Получите доступ к эксклюзивным номерам в Westin и Shangri-La, которые мы забронировали заранее.", cta: "Проверить места", responseTime: "Ответ: < 5 мин", features: ["Без комиссий", "Гарантия брони", "VIP поддержка"] },
    trust: { label: "Нам доверяют", buyers: "500+ Баеров", served: "В прошлый сезон" },
    services: { label: "Экспертиза", title: "Все для поездки", desc: "Фокус на бизнесе.", hotel: { title: "Эксклюзив отели", desc: "Номера в Westin по спеццене.", cta: "Узнать цену" }, transport: { title: "Транспорт", desc: "Встреча в аэропорту.", cta: "Заказать" }, translation: { title: "Перевод", desc: "Проверенные переводчики.", cta: "Узнать детали" } },
    whyUs: { label: "Надежно", title: "Почему мы", titleHighlight: "'Withyou'?", desc1: "Мы с вами (Withyou).", desc2: "Местные в Гуанчжоу.", noBookingTitle: "Почему нет онлайн-бронирования?", noBookingDesc: "Потому что алгоритмы не умеют торговаться за лучшие цены и проверять, действительно ли отель принимает иностранцев. Наша команда это делает.", card1: { title: "Решаем проблемы.", desc: "Не только бронь." }, card2: { title: "Местные.", desc: "Знаем все места." }, float1: "Добро пожаловать!", float2: "С 2015" },
    social: { title: "Отзывы", desc: "Реальные диалоги.", reviews: [{ name: "Иван (RU)", msg1: "Отель супер.", reply: "Удачи!", msg2: "Спасибо." }, { name: "Анна (BY)", msg1: "Нужен переводчик.", reply: "Есть.", msg2: "Беру." }, { name: "Али (KZ)", msg1: "Цена реальная?", reply: "100%.", msg2: "Спасибо." }] },
    footer: { desc: "Ваш надежный партнер.", contact: "Контакты", legal: "Инфо", rights: "Все права защищены.", privacy: "Конфиденциальность", terms: "Условия" },
    floating: { tooltip: "👋 Привет! Ищете отель?" }
  },
  de: {
    header: { subtitle: "Ihr Partner in Guangzhou", cta: "WhatsApp Chat", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agentur Canton Fair", headline: "Beste Zimmer sind nicht online.", headlineHighlight: "Wir haben die Schlüssel.", subheadline: "Vergessen Sie Booking.com. Greifen Sie auf exklusive Offline-Kontingente im Westin & Shangri-La zu.", cta: "Verfügbarkeit prüfen", responseTime: "Antwort: < 5 Min", features: ["Keine Gebühren", "Garantierte Buchung", "VIP Support"] },
    trust: { label: "Vertrauen von", buyers: "500+ Käufern", served: "Letzte Saison" },
    services: { label: "Expertise", title: "Reibungslose Reise", desc: "Fokus aufs Geschäft.", hotel: { title: "Exklusive Hotels", desc: "Zimmer im Westin.", cta: "Angebot holen" }, transport: { title: "Transport", desc: "Gratis Abholung.", cta: "Buchen" }, translation: { title: "Übersetzung", desc: "Muttersprachler.", cta: "Anfragen" } },
    whyUs: { label: "Zuverlässig", title: "Warum", titleHighlight: "'Withyou'?", desc1: "Wir sind bei Ihnen.", desc2: "Echte Menschen vor Ort.", noBookingTitle: "Warum keine Online-Buchung?", noBookingDesc: "Weil Algorithmen nicht die besten Angebote aushandeln oder prüfen können, ob das Hotel wirklich ausländerfreundlich ist. Unser Team schon.", card1: { title: "Problemlöser.", desc: "Nicht nur Betten." }, card2: { title: "Lokale.", desc: "Wir kennen uns aus." }, float1: "Willkommen!", float2: "Seit 2015" },
    social: { title: "Bewertungen", desc: "Echte Chats.", reviews: [{ name: "Hans (DE)", msg1: "Tolles Hotel.", reply: "Viel Erfolg!", msg2: "Perfekt." }, { name: "Julia (AT)", msg1: "Übersetzer?", reply: "Ja, verfügbar.", msg2: "Danke." }, { name: "Murat (TR)", msg1: "Preis echt?", reply: "100% echt.", msg2: "Danke." }] },
    footer: { desc: "Ihr Partner.", contact: "Kontakt", legal: "Rechtliches", rights: "Rechte vorbehalten.", privacy: "Datenschutz", terms: "AGB" },
    floating: { tooltip: "👋 Hallo! Hotel gesucht?" }
  },
  it: {
    header: { subtitle: "Partner a Guangzhou", cta: "Chat WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 #1 Agenzia Fiera Canton", headline: "Le Migliori Camere Sono 'Nascoste'.", headlineHighlight: "Abbiamo Noi Le Chiavi.", subheadline: "Basta combattere con gli algoritmi. Accedi a inventari offline esclusivi al Westin & Shangri-La.", cta: "Vedi Disponibilità", responseTime: "Risposta: < 5 min", features: ["Nessuna comm.", "Prenotazione Garantita", "Supporto VIP"] },
    trust: { label: "Scelto da", buyers: "500+ Buyer", served: "Ultima sessione" },
    services: { label: "Esperienza", title: "Viaggio Perfetto", desc: "Pensa agli affari.", hotel: { title: "Hotel Esclusivi", desc: "Camere Westin.", cta: "Preventivo" }, transport: { title: "Trasporti", desc: "Navetta gratis.", cta: "Prenota" }, translation: { title: "Traduzione", desc: "Madrelingua.", cta: "Richiedi Info" } },
    whyUs: { label: "Affidabile", title: "Perché", titleHighlight: "'Withyou'?", desc1: "Siamo con te.", desc2: "Locali a Guangzhou.", noBookingTitle: "Perché niente prenotazione online?", noBookingDesc: "Perché gli algoritmi non possono negoziare le migliori offerte per te né verificare se l'hotel accoglie davvero gli stranieri. Il nostro team lo fa.", card1: { title: "Risolviamo.", desc: "Non solo hotel." }, card2: { title: "Del posto.", desc: "Conosciamo tutto." }, float1: "Benvenuto!", float2: "Dal 2015" },
    social: { title: "Recensioni", desc: "Chat reali.", reviews: [{ name: "Marco (IT)", msg1: "Hotel top.", reply: "Buona Fiera!", msg2: "Grazie." }, { name: "Elena", msg1: "Traduttore?", reply: "Sì.", msg2: "Prenota." }, { name: "Luca", msg1: "Prezzo vero?", reply: "100% vero.", msg2: "Ok." }] },
    footer: { desc: "Il tuo partner.", contact: "Contatti", legal: "Legale", rights: "Diritti riservati.", privacy: "Privacy", terms: "Termini" },
    floating: { tooltip: "👋 Ciao! Cerchi hotel?" }
  },
  ja: {
    header: { subtitle: "広州の現地パートナー", cta: "WhatsAppチャット", ctaShort: "チャット" },
    hero: { badge: "🏆 広州交易会No.1エージェンシー", headline: "ネットは「満室」ですか？", headlineHighlight: "私たちが部屋を用意します。", subheadline: "予約サイトと戦うのはやめましょう。ウェスティンやシャングリラなど、ネットに出ない特別枠を提供します。", cta: "空室確認", responseTime: "返信: 5分以内", features: ["予約手数料なし", "予約保証", "VIPサポート"] },
    trust: { label: "信頼の実績", buyers: "500名以上のバイヤー", served: "前回実績" },
    services: { label: "専門知識", title: "スムーズな出張", desc: "ビジネスに集中してください。", hotel: { title: "ホテル特別枠", desc: "ウェスティンなど確保済。", cta: "見積もり依頼" }, transport: { title: "移動サポート", desc: "空港無料送迎。", cta: "車両予約" }, translation: { title: "通訳・仕入れ", desc: "現地通訳が交渉支援。", cta: "お問い合わせ" } },
    whyUs: { label: "安心の現地", title: "なぜ", titleHighlight: "'Withyou'？", desc1: "私たちがそばにいます。", desc2: "広州在住のスタッフ。", noBookingTitle: "なぜオンライン予約がないのですか？", noBookingDesc: "アルゴリズムでは最良の取引を交渉したり、ホテルが本当に外国人の受け入れに対応しているか確認したりできないからです。私たちのチームならできます。", card1: { title: "問題解決。", desc: "予約だけじゃない。" }, card2: { title: "現地通。", desc: "穴場を知っています。" }, float1: "ようこそ広州へ！", float2: "2015年から" },
    social: { title: "お客様の声", desc: "実際のやり取り。", reviews: [{ name: "田中 (JP)", msg1: "ホテル最高です。", reply: "楽しんで！", msg2: "また頼みます。" }, { name: "佐藤", msg1: "通訳明日いける？", reply: "はい、可能です。", msg2: "お願いします。" }, { name: "鈴木", msg1: "価格は本当？", reply: "100%本当です。", msg2: "振込ました。" }] },
    footer: { desc: "信頼できるパートナー。", contact: "連絡先", legal: "法的情報", rights: "無断転載禁止", privacy: "プライバシー", terms: "利用規約" },
    floating: { tooltip: "👋 こんにちは！ホテルをお探しですか？" }
  },
  ko: {
    header: { subtitle: "광저우 현지 파트너", cta: "WhatsApp 채팅", ctaShort: "채팅" },
    hero: { badge: "🏆 캔톤페어 1위 에이전시", headline: "온라인엔 '매진'인가요?", headlineHighlight: "저희에겐 '방'이 있습니다.", subheadline: "예약 사이트와 씨름하지 마세요. 온라인에 없는 웨스틴, 샹그릴라 독점 객실을 확보했습니다.", cta: "가능 여부 확인", responseTime: "응답: 5분 이내", features: ["수수료 없음", "예약 보장", "VIP 지원"] },
    trust: { label: "신뢰받는 파트너", buyers: "500+ 바이어", served: "지난 시즌 이용" },
    services: { label: "전문성", title: "완벽한 출장", desc: "비즈니스에 집중하세요.", hotel: { title: "독점 호텔 확보", desc: "웨스틴 객실 보유.", cta: "견적 받기" }, transport: { title: "이동 서비스", desc: "무료 공항 픽업.", cta: "예약 하기" }, translation: { title: "통역 및 소싱", desc: "현지 통역 협상 지원.", cta: "문의 하기" } },
    whyUs: { label: "신뢰 & 현지", title: "왜", titleHighlight: "'Withyou'인가?", desc1: "당신과 함께합니다.", desc2: "광저우 현지인.", noBookingTitle: "왜 온라인 예약이 없나요?", noBookingDesc: "알고리즘은 가격 협상이나 외국인 투숙 가능 여부를 확인할 수 없기 때문입니다. 저희 팀은 가능합니다.", card1: { title: "문제 해결.", desc: "단순 예약 아님." }, card2: { title: "현지 전문가.", desc: "숨은 명소 파악." }, float1: "광저우 환영!", float2: "2015년부터" },
    social: { title: "고객 후기", desc: "실제 대화 내용.", reviews: [{ name: "김철수 (KR)", msg1: "호텔 좋네요.", reply: "즐거운 시간 되세요!", msg2: "완벽합니다." }, { name: "이영희", msg1: "내일 통역 가능?", reply: "네, 가능합니다.", msg2: "예약해주세요." }, { name: "박민수", msg1: "가격 실화?", reply: "100% 맞습니다.", msg2: "입금했습니다." }] },
    footer: { desc: "신뢰할 수 있는 파트너.", contact: "연락처", legal: "법적 고지", rights: "판권 소유.", privacy: "개인정보", terms: "이용약관" },
    floating: { tooltip: "👋 안녕하세요! 호텔 찾으세요?" }
  },
  tr: {
    header: { subtitle: "Guangzhou Ortağınız", cta: "WhatsApp Sohbet", ctaShort: "Sohbet" },
    hero: { badge: "🏆 #1 Güvenilir Acente", headline: "Online Sitelerde 'Yer Yok' mu?", headlineHighlight: "Bizde Yeriniz Hazır.", subheadline: "Algoritmalarla savaşmayı bırakın. Booking.com'da bulamayacağınız Westin & Shangri-La özel odalarına erişin.", cta: "Müsaitlik Kontrolü", responseTime: "Yanıt: < 5 dk", features: ["Komisyon Yok", "Garantili Rezervasyon", "VIP Destek"] },
    trust: { label: "Güvenenler", buyers: "500+ Alıcı", served: "Son Sezon" },
    services: { label: "Uzmanlık", title: "Sorunsuz Seyahat", desc: "İşinize odaklanın.", hotel: { title: "Özel Oteller", desc: "Westin odaları.", cta: "Fiyat Al" }, transport: { title: "Ulaşım", desc: "Ücretsiz karşılama.", cta: "Rezerve Et" }, translation: { title: "Çeviri", desc: "Yerel tercümanlar.", cta: "Bilgi Al" } },
    whyUs: { label: "Güvenilir", title: "Neden", titleHighlight: "'Withyou'?", desc1: "Sizinle beraberiz.", desc2: "Guangzhou yerlisi.", noBookingTitle: "Neden online rezervasyon yok?", noBookingDesc: "Çünkü algoritmalar sizin için en iyi fırsatları pazarlık edemez veya otelin gerçekten yabancı dostu olup olmadığını kontrol edemez. Ekibimiz bunu yapar.", card1: { title: "Çözüm.", desc: "Sadece oda değil." }, card2: { title: "Yerel.", desc: "Her yeri biliyoruz." }, float1: "Hoşgeldiniz!", float2: "2015'ten beri" },
    social: { title: "Yorumlar", desc: "Gerçek sohbetler.", reviews: [{ name: "Ahmet (TR)", msg1: "Otel süper.", reply: "Keyfini çıkar!", msg2: "Harika." }, { name: "Mehmet", msg1: "Tercüman?", reply: "Var.", msg2: "Teşekkürler." }, { name: "Ali", msg1: "Fiyat gerçek mi?", reply: "%100 gerçek.", msg2: "Yatırdım." }] },
    footer: { desc: "Güvenilir ortağınız.", contact: "İletişim", legal: "Yasal", rights: "Saklıdır.", privacy: "Gizlilik", terms: "Şartlar" },
    floating: { tooltip: "👋 Merhaba! Otel mi lazım?" }
  },
  vi: {
    header: { subtitle: "Đối tác tại Quảng Châu", cta: "Chat WhatsApp", ctaShort: "Chat" },
    hero: { badge: "🏆 Đại lý số 1 Canton Fair", headline: "Web báo 'Hết phòng'?", headlineHighlight: "Chúng tôi vẫn còn chỗ.", subheadline: "Đừng lo lắng về thuật toán. Chúng tôi nắm giữ quỹ phòng độc quyền tại Westin & Shangri-La mà Agoda không có.", cta: "Kiểm tra phòng", responseTime: "Phản hồi: < 5 phút", features: ["Không phí", "Đảm bảo có phòng", "Hỗ trợ VIP"] },
    trust: { label: "Được tin dùng bởi", buyers: "500+ Người mua", served: "Mùa trước" },
    services: { label: "Chuyên môn", title: "Chuyến đi suôn sẻ", desc: "Tập trung kinh doanh.", hotel: { title: "Khách sạn độc quyền", desc: "Phòng Westin giá tốt.", cta: "Nhận báo giá" }, transport: { title: "Vận chuyển", desc: "Đón miễn phí.", cta: "Đặt xe ngay" }, translation: { title: "Phiên dịch", desc: "Người bản xứ.", cta: "Tư vấn ngay" } },
    whyUs: { label: "Uy tín", title: "Tại sao", titleHighlight: "'Withyou'?", desc1: "Luôn bên bạn.", desc2: "Người Quảng Châu.", noBookingTitle: "Tại sao không đặt phòng online?", noBookingDesc: "Bởi vì thuật toán không thể thương lượng các giao dịch tốt nhất cho bạn hoặc kiểm tra xem khách sạn có thực sự thân thiện với người nước ngoài hay không. Đội ngũ của chúng tôi làm được.", card1: { title: "Giải quyết vđề.", desc: "Không chỉ đặt phòng." }, card2: { title: "Thổ địa.", desc: "Biết chỗ hay." }, float1: "Chào mừng!", float2: "Từ 2015" },
    social: { title: "Đánh giá", desc: "Chat thực tế.", reviews: [{ name: "Hùng (VN)", msg1: "KS đẹp quá.", reply: "Tận hưởng nhé!", msg2: "Tuyệt." }, { name: "Lan", msg1: "Cần phiên dịch?", reply: "Có sẵn.", msg2: "Đặt giúp." }, { name: "Tuấn", msg1: "Giá thật không?", reply: "100% thật.", msg2: "Đã cọc." }] },
    footer: { desc: "Đối tác tin cậy.", contact: "Liên hệ", legal: "Pháp lý", rights: "Bảo lưu.", privacy: "Riêng tư", terms: "Điều khoản" },
    floating: { tooltip: "👋 Xin chào! Tìm khách sạn?" }
  },
  th: {
    header: { subtitle: "พันธมิตรในกวางโจว", cta: "แชท WhatsApp", ctaShort: "แชท" },
    hero: { badge: "🏆 เอเจนซี่อันดับ 1", headline: "เว็บจองบอก 'เต็ม'?", headlineHighlight: "เรามีกุญแจให้คุณ", subheadline: "เลิกกังวลกับแอปจองห้องพัก เรามีโควต้าพิเศษที่ Westin และ Shangri-La ที่คุณหาไม่ได้ใน Booking.com", cta: "เช็คห้องว่าง", responseTime: "ตอบกลับ: < 5 นาที", features: ["ไม่มีค่าธรรมเนียม", "การันตีห้องพัก", "ดูแลแบบ VIP"] },
    trust: { label: "ได้รับความไว้วางใจ", buyers: "500+ ผู้ซื้อ", served: "ซีซั่นที่แล้ว" },
    services: { label: "ความเชี่ยวชาญ", title: "ทริปราบรื่น", desc: "โฟกัสธุรกิจ", hotel: { title: "โรงแรมพิเศษ", desc: "ห้อง Westin ราคาดี", cta: "ขอใบเสนอราคา" }, transport: { title: "รถรับส่ง", desc: "รับฟรีสนามบิน", cta: "จองรถ" }, translation: { title: "ล่าม", desc: "คนท้องถิ่น", cta: "สอบถามข้อมูล" } },
    whyUs: { label: "เชื่อถือได้", title: "ทำไมต้อง", titleHighlight: "'Withyou'?", desc1: "เราอยู่กับคุณ", desc2: "คนกวางโจว", noBookingTitle: "ทำไมไม่มีระบบจองออนไลน์?", noBookingDesc: "เพราะอัลกอริทึมไม่สามารถต่อรองราคาที่ดีที่สุดหรือตรวจสอบว่าโรงแรมต้อนรับชาวต่างชาติจริงหรือไม่ แต่ทีมงานของเราทำได้", card1: { title: "แก้ปัญหา", desc: "ไม่ใช่แค่จอง" }, card2: { title: "เจ้าถิ่น", desc: "รู้ที่เด็ด" }, float1: "ยินดีต้อนรับ!", float2: "ตั้งแต่ 2015" },
    social: { title: "รีวิว", desc: "แชทจริง", reviews: [{ name: "สมชาย (TH)", msg1: "โรงแรมดีมาก", reply: "ขอให้สนุก!", msg2: "เยี่ยม" }, { name: "นิดา", msg1: "มีล่ามไหม?", reply: "มีครับ", msg2: "จองเลย" }, { name: "วิน", msg1: "ราคาจริงไหม?", reply: "จริง 100%", msg2: "โอนแล้ว" }] },
    footer: { desc: "พันธมิตรที่คุณวางใจ", contact: "ติดต่อ", legal: "กฎหมาย", rights: "สงวนลิขสิทธิ์", privacy: "ความเป็นส่วนตัว", terms: "เงื่อนไข" },
    floating: { tooltip: "👋 สวัสดี! หาโรงแรมอยู่?" }
  },
  // Traditional Chinese (Hong Kong/Taiwan/Macau)
  tc: {
    header: { subtitle: "您在廣州的在地合作夥伴", cta: "開始 WhatsApp 聊天", ctaShort: "聊天" },
    hero: { badge: "🏆 2025 廣交會首選商旅代理", headline: "網上顯示「已滿」？", headlineHighlight: "鑰匙在我們手中。", subheadline: "別再和演算法較勁了。獲取 Booking.com 上找不到的威斯汀和香格里拉獨家內部房源。", cta: "透過 WhatsApp 查詢空房", responseTime: "平均回覆時間：< 5 分鐘", features: ["無預訂手續費", "預訂保障", "1對1 VIP 支援"] },
    trust: { label: "深受來自各地的買家信賴", buyers: "500+ 買家", served: "上屆服務人次" },
    services: { label: "我們的專業", title: "順暢行程所需的一切", desc: "別把時間浪費在安排行程上。專注於您的生意，剩下的交給我們。", hotel: { title: "獨家飯店庫存", desc: "無需支付 OTA 溢價。威斯汀、香格里拉均有保留房。", cta: "獲取報價" }, transport: { title: "無縫交通接駁", desc: "預訂飯店即享免費接機。提供舒適的商務車接送。", cta: "預訂用車" }, translation: { title: "採購與翻譯", desc: "經驗豐富的在地翻譯，協助您爭取更佳交易。", cta: "立即諮詢" } },
    whyUs: { label: "可靠 & 在地", title: "為什麼我們叫", titleHighlight: "'Withyou' (與您同行)?", desc1: "我們不只是一間代理社；我們全程與您 (Withyou) 同行。", desc2: "我們是位於廣州的真人團隊。需要協助時，我們就在 WhatsApp 的另一端。", noBookingTitle: "為什麼我們沒有線上預訂系統？", noBookingDesc: "因為演算法無法為您協商最佳價格，也無法確認飯店是否真正接待外賓。但我們的團隊可以。", card1: { title: "解決問題。", desc: "不只是預訂房間。" }, card2: { title: "廣州在地人。", desc: "熟知隱藏美食與景點。" }, float1: "歡迎來到廣州！", float2: "始於 2015" },
    social: { title: "買家們的真實評價", desc: "來自上屆廣交會的真實對話。", reviews: [{ name: "陳先生 (HK)", msg1: "唔該晒！飯店好正，離地鐵又近。", reply: "廣交會順利！司機喺大堂等緊你。", msg2: "服務一流。十月會再搵你哋。" }, { name: "林小姐 (TW)", msg1: "嗨，請問明天能安排翻譯嗎？", reply: "沒問題，我們有採購專家可安排。", msg2: "太快了吧！請幫我預訂。" }, { name: "張生 (Macau)", msg1: "威斯汀個價平過網上30%，堅定流架？", reply: "100% 堅。我哋有企業協議價。", msg2: "過咗數啦。多謝晒兄弟。" }] },
    footer: { desc: "您值得信賴的廣交會商旅夥伴。", contact: "聯絡我們", legal: "法律聲明", rights: "版權所有。", privacy: "隱私政策", terms: "服務條款" },
    floating: { tooltip: "👋 哈囉！我在線。正在找廣交會附近的飯店？" }
  }
};