import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "it";

export interface Translations {
  nav: { home: string; services: string; pricing: string; about: string; blog: string; contact: string; getQuote: string };
  hero: { badge: string; title: string; subtitle: string; body: string; bodyStrong: string; cta: string; trustRating: string; trustRatingSub: string; trustInsured: string; trustInsuredSub: string; trustEco: string; trustEcoSub: string; trustYears: string; trustYearsSub: string };
  services: { badge: string; heading: string; sub: string; residential: string; commercial: string; deep: string; pressure: string; carpet: string; window: string; tile: string; lease: string; solar: string };
  why: { badge: string; heading: string; headingSpan: string; sub: string; f1title: string; f1desc: string; f2title: string; f2desc: string; f3title: string; f3desc: string; f4title: string; f4desc: string };
  contact: { badge: string; heading: string; sub: string; cta: string; callLabel: string; textLabel: string; visitLabel: string; visitSub: string; hours: string; emergency: string };
  portfolio: { badge: string; heading: string; headingSpan: string; sub: string; cta: string };
  reviews: { badge: string; heading: string; sub: string; stat: string };
  footer: { tagline: string; location: string; locationSub: string; hours: string; ourServices: string; quickLinks: string; contactUs: string };
}

const en: Translations = {
  nav: { home: "HOME", services: "SERVICES", pricing: "PRICING", about: "ABOUT US", blog: "BLOGS", contact: "CONTACT US", getQuote: "Get Quote" },
  hero: {
    badge: "Italy's Professional Cleaning",
    title: "Italia Clean",
    subtitle: "Italy's Most Trusted Professional Cleaning — Homes & Businesses",
    body: "We're not just cleaners — we're Italy's go-to team when the result truly matters. Trusted by",
    bodyStrong: "families and businesses across Rome, Milan, Florence, Turin, and Naples",
    cta: "Get My Price Instantly",
    trustRating: "4.9★ Google Rating", trustRatingSub: "500+ Verified Reviews",
    trustInsured: "Police Checked", trustInsuredSub: "Fully Insured Team",
    trustEco: "Plant-Based Products", trustEcoSub: "Safe for Kids & Pets",
    trustYears: "12+ Years", trustYearsSub: "Serving All of Italy",
  },
  services: {
    badge: "What We Do", heading: "One Company. Every Cleaning Need.",
    sub: "Whether it's a studio apartment in Rome, a busy restaurant kitchen in Milan, or a multi-floor office in Turin — we bring the same discipline, the same products, and the same guarantee to every single job.",
    residential: "We clean your home the way you'd want it done — every shelf, every skirting board, every visit.",
    commercial: "Workplaces that look sharp from the moment the doors open — discreet, consistent, and around your schedule.",
    deep: "The big reset. Perfect after renovations, before moving in, or when regular cleaning just isn't cutting it.",
    pressure: "Years of grime, gone in hours. We restore driveways, paths, and facades to their original finish.",
    carpet: "Hot-water extraction that lifts deep-set dirt, pet odours, and stains your vacuum can't reach.",
    window: "Streak-free glass inside and out — letting in more light and making every room feel bigger.",
    tile: "We get into the grout lines everyone else ignores and restore the colour your tiles were always meant to be.",
    lease: "Bond-back cleaning done right, first time. Full real estate checklist covered, signed receipt included.",
    solar: "Dusty panels can shed up to 30% output. We clean them safely and put your energy efficiency back on track.",
  },
  why: {
    badge: "The Italia Clean Standard", heading: "Built on Reliability.", headingSpan: "Held to a Higher Standard.",
    sub: "We've been cleaning Italy's homes and offices since 2012 — and we've stayed busy because we consistently do it right, the first time.",
    f1title: "Your Neighbours' First Choice", f1desc: "Every cleaner on our team is fully insured and thoroughly vetted before they ever enter a client's home.",
    f2title: "Products You'd Actually Trust", f2desc: "We use only plant-based, non-toxic formulas — effective enough for a professional clean, gentle enough for kids and pets.",
    f3title: "We Work Around Your Life", f3desc: "Early mornings, late evenings, same-day bookings — we fit cleaning into your calendar, not the other way around.",
    f4title: "Not Happy? We Come Back.", f4desc: "If anything isn't right, call us within 24 hours and we'll return at no charge. No debates, no fine print.",
  },
  contact: {
    badge: "Let's Get Started", heading: "Your Cleanest Space Starts Here",
    sub: "No complicated forms, no hidden fees. Tell us about your space, get a fixed price in 60 seconds, and pick a time that works for you.",
    cta: "See My Instant Price", callLabel: "Call Now", textLabel: "Text Us",
    visitLabel: "Visit Us Online", visitSub: "Full contact details",
    hours: "Monday - Sunday: 8:00 AM - 5:00 PM", emergency: "Emergency services 24/7",
  },
  portfolio: {
    badge: "Our Work", heading: "Results That", headingSpan: "Speak for Themselves",
    sub: "Genuine before-and-after shots from real Italian homes and offices — no filters, no staging, just the work our team does every day.",
    cta: "Book Your Transformation",
  },
  reviews: {
    badge: "Verified Reviews", heading: "Why Choose Italia Clean?",
    sub: "Trusted by homeowners and businesses across Italy — Rome, Milan, Florence, Turin, and Naples.",
    stat: "500+ verified reviews from satisfied customers",
  },
  footer: {
    tagline: "Italy's premier cleaning service since 2012. Professional, reliable, and eco-friendly solutions for homes and businesses.",
    location: "Italy", locationSub: "All regions covered",
    hours: "Mon–Sun: 7AM – 7PM",
    ourServices: "Our Services", quickLinks: "Quick Links", contactUs: "Contact Us",
  },
};

const it: Translations = {
  nav: { home: "HOME", services: "SERVIZI", pricing: "PREZZI", about: "CHI SIAMO", blog: "BLOG", contact: "CONTATTACI", getQuote: "Preventivo" },
  hero: {
    badge: "Pulizie Professionali in Italia",
    title: "Italia Clean",
    subtitle: "Il Nome più Affidabile per le Pulizie Professionali in Italia — Case e Aziende",
    body: "Non siamo semplici addetti alle pulizie — siamo il team a cui l'Italia si affida quando il risultato conta davvero. La fiducia di",
    bodyStrong: "famiglie e aziende di Roma, Milano, Firenze, Torino e Napoli",
    cta: "Ottieni il Mio Prezzo",
    trustRating: "Valutazione 4.9★", trustRatingSub: "500+ Recensioni Verificate",
    trustInsured: "Personale Verificato", trustInsuredSub: "Completamente Assicurato",
    trustEco: "Prodotti Vegetali", trustEcoSub: "Sicuri per Bambini e Animali",
    trustYears: "12+ Anni", trustYearsSub: "Al Servizio di Tutta l'Italia",
  },
  services: {
    badge: "Cosa Facciamo", heading: "Un'Azienda. Ogni Esigenza di Pulizia.",
    sub: "Che si tratti di un monolocale a Roma, di una cucina di ristorante a Milano o di un ufficio su più piani a Torino — portiamo la stessa disciplina, gli stessi prodotti e la stessa garanzia ad ogni lavoro.",
    residential: "Puliamo la tua casa come vorresti che fosse fatta — ogni scaffale, ogni battiscopa, ad ogni visita.",
    commercial: "Luoghi di lavoro impeccabili dal momento in cui si aprono le porte — discreti, coerenti e in base al tuo orario.",
    deep: "Il grande reset. Perfetto dopo ristrutturazioni, prima del trasferimento o quando la pulizia regolare non basta.",
    pressure: "Anni di sporcizia, via in poche ore. Ripristiniamo vialetti, percorsi e facciate al loro aspetto originale.",
    carpet: "Estrazione ad acqua calda che rimuove lo sporco profondo, gli odori degli animali e le macchie irremovibili.",
    window: "Vetri senza aloni dentro e fuori — più luce naturale e ogni stanza sembra più grande.",
    tile: "Ci occupiamo delle fughe che tutti ignorano e ripristiniamo il colore che le tue piastrelle avrebbero sempre dovuto avere.",
    lease: "Pulizia fine affitto fatta bene, la prima volta. Tutta la lista di controllo coperta, ricevuta firmata inclusa.",
    solar: "I pannelli sporchi perdono fino al 30% di produzione. Li puliamo in sicurezza e rimettiamo l'efficienza energetica in carreggiata.",
  },
  why: {
    badge: "Lo Standard Italia Clean", heading: "Basati sull'Affidabilità.", headingSpan: "Tenuti a uno Standard più Alto.",
    sub: "Puliamo le case e gli uffici italiani dal 2012 — e siamo rimasti attivi perché lo facciamo sempre bene, dalla prima volta.",
    f1title: "La Prima Scelta dei Tuoi Vicini", f1desc: "Ogni membro del nostro team è completamente assicurato e accuratamente verificato prima di entrare in casa di un cliente.",
    f2title: "Prodotti di cui Ti Puoi Fidare", f2desc: "Utilizziamo solo formule vegetali e non tossiche — abbastanza efficaci per una pulizia professionale, delicate per bambini e animali.",
    f3title: "Lavoriamo Intorno alla Tua Vita", f3desc: "Mattine presto, serate tardi, prenotazioni last minute — adattiamo le pulizie al tuo calendario, non il contrario.",
    f4title: "Non Sei Soddisfatto? Torniamo.", f4desc: "Se qualcosa non va, chiamaci entro 24 ore e torneremo senza costo aggiuntivo. Nessun dibattito, nessuna clausola.",
  },
  contact: {
    badge: "Iniziamo", heading: "Il Tuo Spazio più Pulito Inizia Qui",
    sub: "Nessun modulo complicato, nessuna tariffa nascosta. Parlaci del tuo spazio, ottieni un prezzo fisso in 60 secondi e scegli l'orario che ti conviene.",
    cta: "Vedi il Mio Prezzo Istantaneo", callLabel: "Chiamaci", textLabel: "Scrivici",
    visitLabel: "Visitaci Online", visitSub: "Dettagli di contatto completi",
    hours: "Lunedì - Domenica: 8:00 - 17:00", emergency: "Servizi di emergenza 24/7",
  },
  portfolio: {
    badge: "Il Nostro Lavoro", heading: "I Risultati", headingSpan: "Parlano da Soli",
    sub: "Foto autentiche prima e dopo di case e uffici italiani reali — nessun filtro, nessuna messa in scena, solo il nostro lavoro quotidiano.",
    cta: "Prenota la Tua Trasformazione",
  },
  reviews: {
    badge: "Recensioni Verificate", heading: "Perché Scegliere Italia Clean?",
    sub: "La fiducia di proprietari di case e aziende in tutta Italia — Roma, Milano, Firenze, Torino e Napoli.",
    stat: "Oltre 500 recensioni verificate da clienti soddisfatti",
  },
  footer: {
    tagline: "Il servizio di pulizie di punta d'Italia dal 2012. Soluzioni professionali, affidabili ed ecologiche per case e aziende.",
    location: "Italia", locationSub: "Tutte le regioni coperte",
    hours: "Lun–Dom: 7:00 – 19:00",
    ourServices: "I Nostri Servizi", quickLinks: "Link Rapidi", contactUs: "Contattaci",
  },
};

const translations: Record<Lang, Translations> = { en, it };

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en", setLang: () => {}, t: en,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem("fp_lang") as Lang) || "en";
  });

  const setLang = (l: Lang) => {
    localStorage.setItem("fp_lang", l);
    setLangState(l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
