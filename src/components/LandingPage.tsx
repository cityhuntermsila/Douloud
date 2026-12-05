import React, { useEffect, useRef, useState } from 'react';
import { CharacterMascot } from './CharacterMascot';
import { EmojiArtwork, HOME_ISLAND_IMAGE_URL } from './FairSprites';

export type SiteLang = 'en' | 'fr';
export type LaunchTarget = 'home' | 'map' | 'practice' | 'pronunciation' | 'writing' | 'games' | 'situations';

interface LandingPageProps {
  lang: SiteLang;
  onChangeLang: (lang: SiteLang) => void;
  onLaunchApp: (initialScreen?: LaunchTarget) => void;
}

type CycleId = 'primary' | 'middle' | 'secondary';
type SectionId = 'top' | 'services' | 'cycles' | 'partners' | 'pricing';

interface CycleInfo {
  id: CycleId;
  shortLabel: string;
  badge: string;
  title: string;
  ar: string;
  levels: string[];
  status: string;
  summary: string;
  highlights: string[];
  sampleUnits: Array<{ code: string; name: string; skills: string }>;
  ctaLabel: string;
  liveDemo?: boolean;
}

interface ServiceItem {
  icon: string;
  title: string;
  ar: string;
  desc: string;
  accent: string;
  action: LaunchTarget;
}

interface PartnerItem {
  name: string;
  role: string;
  abbr: string;
  color: string;
}

interface PlanCopy {
  tag: string;
  name: string;
  priceMonthly: string;
  priceAnnual: string;
  period: string;
  annualNote?: string;
  desc: string;
  features: string[];
  cta: string;
  badge?: string;
  modalTitle: string;
}

interface LandingCopy {
  brandSub: string;
  nav: {
    overview: string;
    services: string;
    cycles: string;
    partners: string;
    pricing: string;
    downloadApk: string;
    tryDemo: string;
  };
  hero: {
    eyebrow: string;
    h1Start: string;
    h1Accent1: string;
    h1Mid: string;
    h1Accent2: string;
    h1End: string;
    lead: string;
    leadAr: string;
    ctaPrimary: string;
    ctaApk: string;
    ctaSecondary: string;
    metrics: Array<{ value: string; label: string }>;
    previewBar: string;
    previewPlay: string;
    previewAria: string;
    chips: [string, string, string];
  };
  servicesHead: {
    kicker: string;
    title: string;
    desc: string;
    cardCta: string;
  };
  services: ServiceItem[];
  cyclesHead: {
    kicker: string;
    title: string;
    desc: string;
    tabsAria: string;
    secondaryCta: string;
    dashPrefix: string;
    dashBadge: string;
    progressLabel: string;
    progressLevels: string;
  };
  cycles: CycleInfo[];
  partnersHead: {
    kicker: string;
    title: string;
    desc: string;
    bannerTitle: string;
    bannerDesc: string;
    bannerCta: string;
    bannerModalTitle: string;
  };
  partners: PartnerItem[];
  pricingHead: {
    kicker: string;
    title: string;
    desc: string;
    billingAria: string;
    monthly: string;
    annual: string;
    saveTag: string;
  };
  plans: [PlanCopy, PlanCopy, PlanCopy];
  footer: {
    desc: string;
    openApp: string;
    downloadApk: string;
    practice: string;
    pronunciation: string;
    pricing: string;
    rights: string;
    contact: string;
  };
  modal: {
    aria: string;
    bodyStart: string;
    bodyMid: string;
    bodyEnd: string;
    openDemo: string;
    close: string;
  };
}

const COPY: Record<SiteLang, LandingCopy> = {
  en: {
    brandSub: "5AP English · M'sila University",
    nav: {
      overview: 'Overview',
      services: 'Services',
      cycles: 'Primary & Secondary',
      partners: 'Creators',
      pricing: 'Pricing',
      downloadApk: '⬇ APK',
      tryDemo: 'Open DOULOUD →',
    },
    hero: {
      eyebrow: "DOULOUD Project · Université Mohamed Boudiaf M'sila (5AP Live + Primary → Secondary)",
      h1Start: 'DOULOUD · Interactive ',
      h1Accent1: '5AP English',
      h1Mid: ' & ',
      h1Accent2: 'High School',
      h1End: ' Platform.',
      lead:
        'All 6 official 5th Grade lessons, interactive reading & grammar practice, /ʒ/·/dʒ/·/ŋ/·/j/·/w/ voice studio, Town Map games, 9 picture scenes, and Writing Lab — online & offline.',
      leadAr:
        'مشروع دولود التعليمي لتعلّم اللغة الإنجليزية للسنة الخامسة ابتدائي · جامعة محمد بوضياف المسيلة 28000، الجزائر.',
      ctaPrimary: 'Launch DOULOUD (5AP) →',
      ctaApk: '⬇ Download Android App (Douloud.apk)',
      ctaSecondary: 'Explore Curriculum',
      metrics: [
        { value: '5AP · 6 Units', label: 'Jobs, Hobbies, Town, Signs, Holidays, Travel' },
        { value: '6 Attractions', label: 'Learn, Practice, Phonics, Games, Scenes, Write' },
        { value: 'Web + APK', label: '100% Online & Offline Audio' },
      ],
      previewBar: 'douloud.univ-msila.dz · Live 5AP Workbook App',
      previewPlay: '▶ Open DOULOUD 5AP App',
      previewAria: 'Launch DOULOUD 5AP',
      chips: ['6 Lessons + Town Map', 'Voice & Intonation', '6-Skill Writing Lab'],
    },
    servicesHead: {
      kicker: '6 Fair Attractions · 5AP Workbook',
      title: 'Every Skill in the Official 5AP Programme',
      desc:
        'Every school cycle uses the same interactive toolkit. Click any attraction below to open it live inside DOULOUD · 5AP.',
      cardCta: 'Open this module →',
    },
    services: [
      {
        icon: '🎪',
        title: 'Learn English (6 Lessons)',
        ar: 'دروس مصوّرة · مفردات، حوارات وقواعد',
        desc: 'Words with pictures & Arabic, key sentences, act-out dialogues, grammar cards, and quick quizzes across all 6 lessons.',
        accent: '#f5a623',
        action: 'map',
      },
      {
        icon: '🧩',
        title: 'Workbook Practice Tasks',
        ar: 'قراءة، صح/خطأ، ملء الفراغات والربط',
        desc: 'Reading passages with audio, True/False, word-box gap fills, grammar MCQs, and pair matching for each lesson.',
        accent: '#2ea344',
        action: 'practice',
      },
      {
        icon: '🎤',
        title: 'Pronunciation & Intonation',
        ar: 'استوديو النطق · /ʒ/ vs /dʒ/ · /ŋ/ vs /n/ · /j/ vs /w/',
        desc: 'Minimal pairs, tongue twisters, word classification, ↗↘ intonation quiz, and microphone speech check.',
        accent: '#ef7b16',
        action: 'pronunciation',
      },
      {
        icon: '🎡',
        title: 'Fun Games & Town Map',
        ar: 'ألغاز، الكلمة الدخيلة، بطاقات وخريطة المدينة',
        desc: '18 Who am I? riddles, Odd One Out, 18 Word Scrambles, Memory Cards, and an interactive clickable Town Map.',
        accent: '#e04d3c',
        action: 'games',
      },
      {
        icon: '🎈',
        title: 'Describe a Situation',
        ar: '9 مشاهد مصوّرة + 3 قصص مصوّرة',
        desc: 'Interactive scenes (Garage, Hospital, Taghit, Tikjda...) + 3 comic stories with comprehension & word ordering.',
        accent: '#8a48d6',
        action: 'situations',
      },
      {
        icon: '✏️',
        title: '6-Part Writing Lab',
        ar: 'مخبر الكتابة · ترتيب، ترقيم، تصحيح وإملاء',
        desc: 'Word order, punctuation & capitals, separate words, mistake correction, paragraph cards, and audio dictation.',
        accent: '#1889b8',
        action: 'writing',
      },
    ],
    cyclesHead: {
      kicker: 'Complete Algerian Curriculum',
      title: 'Built for 5AP Today · Scalable to Middle & Secondary',
      desc:
        'Explore the complete live 5AP workbook programme and see how the exact same platform extends across Algerian Middle and High School cycles.',
      tabsAria: 'Algerian school cycles',
      secondaryCta: 'View Family & School Plans',
      dashPrefix: 'Curriculum Preview · ',
      dashBadge: 'All SaaS Services Included',
      progressLabel: 'Multi-level tracking (Parents & Teachers)',
      progressLevels: 'Primary (5AP Live) · Middle 1AM–4AM · Secondary 1AS–3AS',
    },
    cycles: [
      {
        id: 'primary',
        shortLabel: 'Primary (5AP Live)',
        badge: 'Primary Cycle · الابتدائي',
        title: 'Algerian Primary · 5th Grade (5AP)',
        ar: 'السنة الخامسة ابتدائي · المهن، الهوايات، المدينة، الاتجاهات، العطل والسفر',
        levels: ['5AP (Live App)', '3AP–4AP'],
        status: 'Complete 5AP Workbook Live',
        summary:
          'Complete 5AP experience covering Sequence 1 (Jobs & Hobbies), Sequence 2 (Hometown, Amenities & Directions), and Sequence 3 (Holidays & Travelling).',
        highlights: [
          '6 illustrated lessons with dialogues, grammar boxes & native audio',
          'Practice Lab: Reading T/F, gap fills, grammar choice & matching',
          'Target sounds /ʒ/ vs /dʒ/, /ŋ/ vs /n/, /j/ vs /w/ & Intonation ↗↘',
          'Writing Lab: Reorder, Capitals, Mistakes, Card Paragraphs & Dictation',
        ],
        sampleUnits: [
          { code: 'Seq 1', name: 'Jobs & Occupations · Hobbies & Days', skills: 'Lesson 1–2 · /ʒ/ vs /dʒ/ · /ŋ/ vs /n/' },
          { code: 'Seq 2', name: 'My Town: Amenities · Directions & Signs', skills: 'Lesson 3–4 · Town Map · /j/ vs /w/' },
          { code: 'Seq 3', name: 'Holidays & Seasons · Travelling & Transport', skills: 'Lesson 5–6 · Stories · Writing Lab' },
        ],
        ctaLabel: 'Launch 5AP App Now',
        liveDemo: true,
      },
      {
        id: 'middle',
        shortLabel: 'Middle School',
        badge: 'Middle School · المتوسط',
        title: 'Algerian Middle School (1AM · 2AM · 3AM · 4AM)',
        ar: 'الطور المتوسط: من الأولى متوسط إلى شهادة التعليم المتوسط BEM',
        levels: ['1AM', '2AM', '3AM', '4AM (BEM)'],
        status: 'Same Interactive Services for Middle School',
        summary:
          'The exact same SaaS experience scaled for official middle-school sequences: contextual grammar, listening comprehension, pronunciation drills, and BEM exam prep.',
        highlights: [
          'Advanced Practice Lab: verb tenses (Past / Future) & sentence structure',
          'Pronunciation Studio: word stress, final -ed / -s & speaking checks',
          'Interactive reading passages & step-by-step situations of integration',
          'Timed BEM mock quizzes with automatic parent & teacher tracking',
        ],
        sampleUnits: [
          { code: '1AM–2AM', name: 'Me, My Friends, Shopping & Daily Routine', skills: 'Grammar · Listening · Dialogue' },
          { code: '3AM', name: 'Me, My Abilities, Lifestyles & Science', skills: 'Phonetics · Guided Writing' },
          { code: '4AM BEM', name: 'Landmarks, Citizenship & BEM Exam Prep', skills: 'BEM Papers · Quizzes · Oral Coach' },
        ],
        ctaLabel: 'Explore Interactive Preview',
      },
      {
        id: 'secondary',
        shortLabel: 'Secondary / BAC',
        badge: 'Secondary Cycle · الثانوي',
        title: 'Algerian Secondary (1AS · 2AS · 3AS BAC)',
        ar: 'الطور الثانوي: جميع الشعب العلمية والأدبية + تحضير البكالوريا',
        levels: ['1AS', '2AS', '3AS (BAC)'],
        status: 'Same Interactive Services for High School & BAC',
        summary:
          'The same modern SaaS suite tailored to Scientific, Literary & Foreign Language streams: official thematic units, essay workshops, phonology, and BAC papers.',
        highlights: [
          'Official themes: Ethics in Business, Safety First, Astronomy, Civilizations',
          'BAC Phonology Studio: stressed syllables, silent letters, final -ed / -s',
          'Practice Lab: sentence transformation, link words & academic vocabulary',
          'Offline Android APK revision dashboard all the way to BAC exam day',
        ],
        sampleUnits: [
          { code: '1AS', name: 'Getting Through, Our Findings Show & Back to Nature', skills: 'Comprehension · Grammar' },
          { code: '2AS', name: 'Signs of the Time, Make Peace & Waste Not Want Not', skills: 'Essay Builder · Phonology' },
          { code: '3AS BAC', name: 'Ethics, Astronomy, Safety First & Civilizations', skills: 'BAC Papers · Oral · Practice Lab' },
        ],
        ctaLabel: 'Preview Student Workspace',
      },
    ],
    partnersHead: {
      kicker: 'Project Team · DOULOUD',
      title: 'Project Creators — DOULOUD',
      desc: "Conceived and developed at Université Mohamed Boudiaf M'sila 28000, Algérie.",
      bannerTitle: "Université Mohamed Boudiaf M'sila 28000, Algérie",
      bannerDesc:
        'DOULOUD — Interactive 5th Grade (5AP) English learning platform with offline audio, voice recognition, pronunciation studio, games, scenes, and writing lab.',
      bannerCta: 'Launch DOULOUD (5AP) →',
      bannerModalTitle: 'DOULOUD Project',
    },
    partners: [
      { name: 'Boutaleb Khouloud', role: 'Project Creator · DOULOUD', abbr: 'BK', color: '#d93b75' },
      { name: 'Ziane Douaa', role: 'Project Creator · DOULOUD', abbr: 'ZD', color: '#1889b8' },
      { name: 'Benadel Islem', role: 'Project Creator · DOULOUD', abbr: 'BI', color: '#2ea344' },
      { name: 'Mostefa Tabbakh', role: 'Project Creator · DOULOUD', abbr: 'MT', color: '#ef7b16' },
    ],
    pricingHead: {
      kicker: 'Access Plans',
      title: 'Flexible Plans for Every Family & School',
      desc:
        'Start free with the interactive DOULOUD 5AP module, then unlock all Algerian Primary, Middle & Secondary levels.',
      billingAria: 'Billing period',
      monthly: 'Monthly',
      annual: 'Annual',
      saveTag: '-25%',
    },
    plans: [
      {
        tag: 'Starter',
        name: 'Free',
        priceMonthly: '0 DZD',
        priceAnnual: '0 DZD',
        period: '/ forever',
        desc: 'Perfect to explore the complete interactive DOULOUD 5AP workbook right away.',
        features: [
          '✓ Interactive DOULOUD 5AP (All 6 Lessons)',
          '✓ Fun Games, Town Map, 9 Scenes & 3 Stories',
          '✓ Pronunciation Studio & 6-Part Writing Lab',
          '✓ Web App + Offline Android APK access',
        ],
        cta: 'Start for Free',
        modalTitle: 'Free Starter Plan',
      },
      {
        tag: 'Family · 5AP → 3AS',
        name: 'Family Pass',
        badge: 'Most Popular',
        priceMonthly: '1,200 DZD',
        priceAnnual: '900 DZD',
        period: '/ month',
        annualNote: '(billed annually)',
        desc: 'All Primary, Middle & Secondary levels for up to 3 children.',
        features: [
          '✓ Up to 3 student profiles (Primary, Middle & High School)',
          '✓ Unlimited Lessons, Practice Lab, Voice Studio & Writing Lab',
          '✓ Full BEM (4AM) & BAC (3AS) exam prep included',
          '✓ Parent progress dashboard & 100% offline Android APK',
        ],
        cta: 'Choose Family Pass',
        modalTitle: 'Family Pass',
      },
      {
        tag: 'Institutions',
        name: 'School & Academy',
        priceMonthly: '9,500 DZD',
        priceAnnual: '7,500 DZD',
        period: '/ month · per class',
        desc: 'Turnkey EdTech solution for private schools and language centers.',
        features: [
          '✓ Up to 35 students per class + Teacher Portal',
          '✓ All Algerian cycles (Primary → Secondary)',
          '✓ Progress reports & interactive assignments',
          '✓ Android tablet rollout & priority support',
        ],
        cta: 'Request School Demo',
        modalTitle: 'School & Academy Plan',
      },
    ],
    footer: {
      desc: "DOULOUD — Interactive 5AP & multi-cycle English learning platform conceived at Université Mohamed Boudiaf M'sila.",
      openApp: 'Open DOULOUD 5AP',
      downloadApk: '⬇ Download Douloud.apk',
      practice: 'Practice Lab',
      pronunciation: 'Pronunciation Studio',
      pricing: 'Pricing',
      rights: '© 2026 DOULOUD · Boutaleb Khouloud · Ziane Douaa · Benadel Islem · Mostefa Tabbakh',
      contact: "Université Mohamed Boudiaf M'sila 28000, Algérie",
    },
    modal: {
      aria: 'DOULOUD Information',
      bodyStart: 'Thank you for exploring ',
      bodyMid: " — conceived at ",
      bodyEnd: ' by Boutaleb Khouloud, Ziane Douaa, Benadel Islem, and Mostefa Tabbakh.',
      openDemo: 'Open DOULOUD 5AP →',
      close: 'Close',
    },
  },

  fr: {
    brandSub: "Anglais 5AP · Université de M'sila",
    nav: {
      overview: 'Accueil',
      services: 'Services',
      cycles: 'Primaire & Secondaire',
      partners: 'Concepteurs',
      pricing: 'Abonnements',
      downloadApk: '⬇ APK',
      tryDemo: 'Ouvrir DOULOUD →',
    },
    hero: {
      eyebrow: "Projet DOULOUD · Université Mohamed Boudiaf M'sila (5AP en direct + Primaire → Secondaire)",
      h1Start: 'DOULOUD · L’anglais interactif ',
      h1Accent1: '5AP Primaire',
      h1Mid: ' & ',
      h1Accent2: 'Secondaire',
      h1End: ' algérien.',
      lead:
        'Les 6 leçons officielles de 5e année primaire, exercices de lecture et grammaire, studio phonétique /ʒ/·/dʒ/·/ŋ/·/j/·/w/, Fun Games + carte de la ville, 9 scènes et Writing Lab — en ligne et hors-ligne.',
      leadAr:
        'مشروع دولود التعليمي لتعلّم اللغة الإنجليزية للسنة الخامسة ابتدائي · جامعة محمد بوضياف المسيلة 28000، الجزائر.',
      ctaPrimary: 'Lancer DOULOUD (5AP) →',
      ctaApk: '⬇ Télécharger l’application (Douloud.apk)',
      ctaSecondary: 'Voir le programme',
      metrics: [
        { value: '5AP · 6 Leçons', label: 'Jobs, Hobbies, Town, Signs, Holidays, Travel' },
        { value: '6 Attractions', label: 'Learn, Practice, Phonics, Games, Scenes, Write' },
        { value: 'Web + APK', label: 'Audio 100 % en ligne et hors-ligne' },
      ],
      previewBar: 'douloud.univ-msila.dz · Cahier interactif 5AP en direct',
      previewPlay: '▶ Ouvrir l’application DOULOUD 5AP',
      previewAria: 'Ouvrir l’application interactive DOULOUD 5AP',
      chips: ['6 Leçons + Town Map', 'Voix & Intonation ↗↘', 'Writing Lab 6 étapes'],
    },
    servicesHead: {
      kicker: 'Les 6 Attractions · Cahier 5AP',
      title: 'Tout le programme officiel de 5ème année primaire',
      desc:
        'Cliquez sur n’importe quelle attraction ci-dessous pour ouvrir directement le module correspondant dans DOULOUD · 5AP.',
      cardCta: 'Ouvrir ce module →',
    },
    services: [
      {
        icon: '🎪',
        title: 'Learn English (6 Leçons)',
        ar: 'دروس مصوّرة · مفردات، حوارات وقواعد',
        desc: 'Vocabulaire illustré avec arabe, phrases clés, dialogues interactifs, fiches de grammaire et quiz rapides.',
        accent: '#f5a623',
        action: 'map',
      },
      {
        icon: '🧩',
        title: 'Practice (Cahier 5AP)',
        ar: 'قراءة، صح/خطأ، ملء الفراغات والربط',
        desc: 'Textes de lecture audio avec Vrai/Faux, mots à placer, QCM de grammaire et paires à relier pour chaque leçon.',
        accent: '#2ea344',
        action: 'practice',
      },
      {
        icon: '🎤',
        title: 'Pronunciation & Intonation',
        ar: 'استوديو النطق · /ʒ/ vs /dʒ/ · /ŋ/ vs /n/ · /j/ vs /w/',
        desc: 'Paires minimales, virelangues, classement des sons, quiz d’intonation ↗↘ et entraînement au microphone.',
        accent: '#ef7b16',
        action: 'pronunciation',
      },
      {
        icon: '🎡',
        title: 'Fun Games & Town Map',
        ar: 'ألغاز، الكلمة الدخيلة، بطاقات وخريطة المدينة',
        desc: '18 devinettes Who am I?, Odd One Out, 18 Word Scrambles, cartes mémoire et carte cliquable de la ville.',
        accent: '#e04d3c',
        action: 'games',
      },
      {
        icon: '🎈',
        title: 'Describe a Situation',
        ar: '9 مشاهد مصوّرة + 3 قصص مصوّرة',
        desc: '9 scènes (Garage, Hôpital, Taghit, Tikjda...) + 3 histoires en images avec questions et remise en ordre.',
        accent: '#8a48d6',
        action: 'situations',
      },
      {
        icon: '✏️',
        title: 'Writing Lab (6 compétences)',
        ar: 'مخبر الكتابة · ترتيب، ترقيم، تصحيح وإملاء',
        desc: 'Remise en ordre, ponctuation et majuscules, séparation de mots, correction d’erreurs, paragraphes et dictée.',
        accent: '#1889b8',
        action: 'writing',
      },
    ],
    cyclesHead: {
      kicker: 'Programme Algérien Complet',
      title: 'Complet pour la 5AP · Évolutif vers le Moyen et le Secondaire',
      desc:
        'Découvrez l’application complète de 5e année primaire et voyez comment la même plateforme SaaS s’étend au collège et au lycée.',
      tabsAria: 'Cycles scolaires algériens',
      secondaryCta: 'Voir l’abonnement Famille / École',
      dashPrefix: 'Aperçu du programme · ',
      dashBadge: 'Mêmes services SaaS inclus',
      progressLabel: 'Suivi multi-niveaux (Parent & Enseignant)',
      progressLevels: 'Primaire (5AP Dispo) · Moyen 1AM–4AM · Secondaire 1AS–3AS',
    },
    cycles: [
      {
        id: 'primary',
        shortLabel: 'Primaire (5AP Live)',
        badge: 'Cycle Primaire · الابتدائي',
        title: 'Primaire Algérien · 5e Année (5AP)',
        ar: 'السنة الخامسة ابتدائي · المهن، الهوايات، المدينة، الاتجاهات، العطل والسفر',
        levels: ['5AP (Disponible)', '3AP–4AP'],
        status: 'Cahier complet 5AP en direct',
        summary:
          'Application 5AP complète couvrant la Séquence 1 (Métiers & Loisirs), Séquence 2 (Ville, Mairie & Directions) et Séquence 3 (Vacances & Voyages).',
        highlights: [
          '6 leçons illustrées avec dialogues, grammaire et audio anglais natif',
          'Practice Lab : Lecture Vrai/Faux, textes à trous, choix et paires',
          'Phonétique 5AP (/ʒ/ vs /dʒ/, /ŋ/ vs /n/, /j/ vs /w/) & Intonation ↗↘',
          'Writing Lab : Ordre des mots, majuscules, erreurs, cartes et dictée',
        ],
        sampleUnits: [
          { code: 'Seq 1', name: 'Jobs & Occupations · Hobbies & Days', skills: 'Leçon 1–2 · /ʒ/ vs /dʒ/ · /ŋ/ vs /n/' },
          { code: 'Seq 2', name: 'My Town: Amenities · Directions & Signs', skills: 'Leçon 3–4 · Town Map · /j/ vs /w/' },
          { code: 'Seq 3', name: 'Holidays & Seasons · Travelling & Transport', skills: 'Leçon 5–6 · Histoires · Writing Lab' },
        ],
        ctaLabel: 'Ouvrir l’app 5AP maintenant',
        liveDemo: true,
      },
      {
        id: 'middle',
        shortLabel: 'Cycle Moyen',
        badge: 'Cycle Moyen · المتوسط',
        title: 'Moyen Algérien (1AM · 2AM · 3AM · 4AM)',
        ar: 'الطور المتوسط: من الأولى متوسط إلى شهادة التعليم المتوسط BEM',
        levels: ['1AM', '2AM', '3AM', '4AM (BEM)'],
        status: 'Mêmes services adaptés au collège',
        summary:
          'Retrouvez la même expérience interactive adaptée aux séquences officielles du collège : grammaire contextualisée, compréhension orale, prononciation et entraînement BEM.',
        highlights: [
          'Practice Lab avancé : conjugaison, temps (Past / Future) et structure de phrases',
          'Pronunciation Studio : accent tonique, finales -ed / -s et entraînement oral',
          'Textes & situations d’intégration interactives corrigées pas à pas',
          'Quiz chronométrés & sujets types BEM avec suivi des progrès',
        ],
        sampleUnits: [
          { code: '1AM–2AM', name: 'Me, My Friends, Shopping & Daily Routine', skills: 'Grammaire · Écoute · Dialogue' },
          { code: '3AM', name: 'Me, My Abilities, Lifestyles & Science', skills: 'Phonétique · Rédaction guidée' },
          { code: '4AM BEM', name: 'Landmarks, Citizenship & Exam Prep', skills: 'Annales BEM · Quiz · Coaching oral' },
        ],
        ctaLabel: 'Découvrir l’aperçu interactif',
      },
      {
        id: 'secondary',
        shortLabel: 'Cycle Secondaire',
        badge: 'Cycle Secondaire · الثانوي',
        title: 'Secondaire Algérien (1AS · 2AS · 3AS BAC)',
        ar: 'الطور الثانوي: جميع الشعب العلمية والأدبية + تحضير البكالوريا',
        levels: ['1AS', '2AS', '3AS (BAC)'],
        status: 'Mêmes services adaptés au lycée & BAC',
        summary:
          'La même plateforme SaaS enrichie pour les lycéens algériens (Scientifiques, Lettres & Langues) : unités officielles, expression écrite, phonologie et annales BAC.',
        highlights: [
          'Unités officielles : Ethics in Business, Safety First, Astronomy, Civilizations',
          'Studio Phonétique BAC : syllabes accentuées, silent letters, final -ed / -s',
          'Practice Lab : transformation de phrases, connecteurs logiques et vocabulaire',
          'Mode hors-ligne & tableau de bord de révision jusqu’au jour du BAC',
        ],
        sampleUnits: [
          { code: '1AS', name: 'Getting Through, Our Findings Show & Back to Nature', skills: 'Compréhension · Grammaire' },
          { code: '2AS', name: 'Signs of the Time, Make Peace & Waste Not Want Not', skills: 'Essay Builder · Phonologie' },
          { code: '3AS BAC', name: 'Ethics, Astronomy, Safety First & Civilizations', skills: 'Sujets BAC · Oral · Practice Lab' },
        ],
        ctaLabel: 'Explorer l’interface élève',
      },
    ],
    partnersHead: {
      kicker: 'Équipe du projet · DOULOUD',
      title: 'Les Concepteurs du projet DOULOUD',
      desc: "Conçu et réalisé à l'Université Mohamed Boudiaf M'sila 28000, Algérie.",
      bannerTitle: "Université Mohamed Boudiaf M'sila 28000, Algérie",
      bannerDesc:
        "Projet DOULOUD — Plateforme interactive d'anglais 5AP avec audio en ligne et hors-ligne, reconnaissance vocale, jeux, situations et écriture.",
      bannerCta: 'Lancer DOULOUD (5AP) →',
      bannerModalTitle: 'Projet DOULOUD',
    },
    partners: [
      { name: 'Boutaleb Khouloud', role: 'Conceptrice · Projet DOULOUD', abbr: 'BK', color: '#d93b75' },
      { name: 'Ziane Douaa', role: 'Conceptrice · Projet DOULOUD', abbr: 'ZD', color: '#1889b8' },
      { name: 'Benadel Islem', role: 'Concepteur · Projet DOULOUD', abbr: 'BI', color: '#2ea344' },
      { name: 'Mostefa Tabbakh', role: 'Concepteur · Projet DOULOUD', abbr: 'MT', color: '#ef7b16' },
    ],
    pricingHead: {
      kicker: 'Formules d’accès',
      title: 'Des formules flexibles pour chaque famille et école',
      desc:
        'Commencez gratuitement avec le cahier interactif DOULOUD 5AP, puis débloquez l’ensemble des niveaux Primaire, Moyen et Secondaire.',
      billingAria: 'Période de facturation',
      monthly: 'Mensuel',
      annual: 'Annuel',
      saveTag: '-25%',
    },
    plans: [
      {
        tag: 'Découverte',
        name: 'Gratuit',
        priceMonthly: '0 DA',
        priceAnnual: '0 DA',
        period: '/ toujours',
        desc: 'Idéal pour découvrir tout le programme interactif DOULOUD 5AP dès maintenant.',
        features: [
          '✓ Cahier complet DOULOUD 5AP (6 leçons)',
          '✓ Fun Games, Carte de la ville, 9 scènes & 3 histoires',
          '✓ Studio Phonétique & Writing Lab (6 activités)',
          '✓ Accès Web & Application Android APK hors-ligne',
        ],
        cta: 'Commencer gratuitement',
        modalTitle: 'Offre Découverte Gratuite',
      },
      {
        tag: 'Famille · 5AP → 3AS',
        name: 'Pass Famille',
        badge: 'Le plus populaire',
        priceMonthly: '1 200 DA',
        priceAnnual: '900 DA',
        period: '/ mois',
        annualNote: '(facturé annuellement)',
        desc: 'Tous les niveaux Primaire, Moyen & Secondaire pour jusqu’à 3 enfants.',
        features: [
          '✓ Jusqu’à 3 profils élèves (Primaire, Moyen & Lycée)',
          '✓ Accès illimité : Leçons, Practice, Micro & Writing Lab',
          '✓ Préparation BEM (4AM) & BAC (3AS) incluse',
          '✓ Tableau de bord parental & mode hors-ligne APK',
        ],
        cta: 'Choisir le Pass Famille',
        modalTitle: 'Pass Famille',
      },
      {
        tag: 'Établissements',
        name: 'École & Académie',
        priceMonthly: '9 500 DA',
        priceAnnual: '7 500 DA',
        period: '/ mois · par classe',
        desc: 'Solution clé en main pour écoles privées et centres de langues.',
        features: [
          '✓ Jusqu’à 35 élèves par classe + portail enseignant',
          '✓ Tous les cycles algériens (Primaire → Secondaire)',
          '✓ Rapports de progression & devoirs interactifs',
          '✓ Déploiement tablettes Android & support prioritaire',
        ],
        cta: 'Demander une démo école',
        modalTitle: 'Offre École & Académie',
      },
    ],
    footer: {
      desc: "DOULOUD — Plateforme d’apprentissage de l’anglais 5AP conçue à l'Université Mohamed Boudiaf M'sila.",
      openApp: 'Ouvrir DOULOUD 5AP',
      downloadApk: '⬇ Télécharger Douloud.apk',
      practice: 'Practice Lab',
      pronunciation: 'Pronunciation Studio',
      pricing: 'Abonnements',
      rights: '© 2026 DOULOUD · Boutaleb Khouloud · Ziane Douaa · Benadel Islem · Mostefa Tabbakh',
      contact: "Université Mohamed Boudiaf M'sila 28000, Algérie",
    },
    modal: {
      aria: 'À propos de DOULOUD',
      bodyStart: 'Merci pour votre intérêt pour ',
      bodyMid: " — projet conçu à ",
      bodyEnd: ' par Boutaleb Khouloud, Ziane Douaa, Benadel Islem et Mostefa Tabbakh.',
      openDemo: 'Ouvrir DOULOUD 5AP →',
      close: 'Fermer',
    },
  },
};

const SECTION_IDS: SectionId[] = ['top', 'services', 'cycles', 'partners', 'pricing'];

export const LandingPage: React.FC<LandingPageProps> = ({
  lang,
  onChangeLang,
  onLaunchApp,
}) => {
  const [selectedCycle, setSelectedCycle] = useState<CycleId>('primary');
  const [annual, setAnnual] = useState(true);
  const [chosenPlan, setChosenPlan] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const pageRef = useRef<HTMLDivElement | null>(null);

  const t = COPY[lang];
  const cycle = t.cycles.find((c) => c.id === selectedCycle) || t.cycles[0];
  const apkDownloadUrl =
    typeof window !== 'undefined' &&
    (window.location.hostname === '127.0.0.1' ||
      window.location.hostname === 'localhost' ||
      /^192\.168\.|^10\./.test(window.location.hostname))
      ? '/Douloud.apk'
      : 'https://github.com/cityhuntermsila/Douloud/raw/main/Douloud.apk';

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const targets = SECTION_IDS.map((id) => root.querySelector(`#${id}`)).filter(
      (el): el is Element => Boolean(el)
    );
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry;
          }
        }
        if (best?.target?.id) {
          setActiveSection(best.target.id as SectionId);
        }
      },
      { root, threshold: [0.35, 0.55, 0.75] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const root = pageRef.current;
    const target = root?.querySelector<HTMLElement>(`#${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={pageRef} className="saas-page">
      {/* Sticky Navigation */}
      <header className="saas-nav">
        <div className="saas-container saas-nav-inner">
          <a
            href="#top"
            className="saas-brand"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
          >
            <img
              src="/assets/pwa/icon-192.png"
              alt="DOULOUD"
              className="saas-brand-logo"
            />
            <span>
              <b>DOULOUD</b>
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav className="saas-nav-links" aria-label="Main navigation">
            <button
              type="button"
              className={activeSection === 'services' ? 'cur' : ''}
              onClick={() => scrollToSection('services')}
            >
              {t.nav.services}
            </button>
            <button
              type="button"
              className={activeSection === 'cycles' ? 'cur' : ''}
              onClick={() => scrollToSection('cycles')}
            >
              {t.nav.cycles}
            </button>
            <button
              type="button"
              className={activeSection === 'partners' ? 'cur' : ''}
              onClick={() => scrollToSection('partners')}
            >
              {t.nav.partners}
            </button>
            <button
              type="button"
              className={activeSection === 'pricing' ? 'cur' : ''}
              onClick={() => scrollToSection('pricing')}
            >
              {t.nav.pricing}
            </button>
          </nav>

          <div className="saas-nav-actions">
            {/* Language Switcher EN / FR */}
            <div className="saas-lang-switch" role="group" aria-label="Language switcher EN / FR">
              <button
                type="button"
                className={lang === 'en' ? 'cur' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'fr' ? 'cur' : ''}
                aria-pressed={lang === 'fr'}
                onClick={() => onChangeLang('fr')}
              >
                FR
              </button>
            </div>

            <a
              href={apkDownloadUrl}
              download="Douloud.apk"
              className="saas-btn apk"
              title={t.hero.ctaApk}
            >
              {t.nav.downloadApk}
            </a>

            <button
              type="button"
              className="saas-btn primary"
              onClick={() => onLaunchApp('home')}
            >
              {t.nav.tryDemo}
            </button>
          </div>
        </div>
      </header>

      {/* Right-side Division Indicator Dots (Desktop) */}
      <aside className="saas-section-rail" aria-label="Page divisions">
        {(
          [
            ['top', t.nav.overview],
            ['services', t.nav.services],
            ['cycles', t.nav.cycles],
            ['partners', t.nav.partners],
            ['pricing', t.nav.pricing],
          ] as Array<[SectionId, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`saas-rail-dot${activeSection === id ? ' cur' : ''}`}
            onClick={() => scrollToSection(id)}
            aria-label={label}
            title={label}
          />
        ))}
      </aside>

      {/* DIVISION 1: Hero Section (Full Viewport) */}
      <section id="top" className="saas-division saas-hero">
        <div className="saas-container saas-hero-grid">
          <div className="saas-hero-copy">
            <div className="saas-eyebrow">
              <span className="saas-dot" />
              {t.hero.eyebrow}
            </div>

            <h1 className="saas-h1">
              {t.hero.h1Start}
              <span className="saas-accent">{t.hero.h1Accent1}</span>
              {t.hero.h1Mid}
              <span className="saas-accent-alt">{t.hero.h1Accent2}</span>
              {t.hero.h1End}
            </h1>

            <p className="saas-lead">{t.hero.lead}</p>
            <p className="saas-lead-ar ar">{t.hero.leadAr}</p>

            <div className="saas-hero-ctas">
              <button
                type="button"
                className="saas-btn primary lg"
                onClick={() => onLaunchApp('home')}
              >
                {t.hero.ctaPrimary}
              </button>
              <a
                href={apkDownloadUrl}
                download="Douloud.apk"
                className="saas-btn apk lg"
              >
                {t.hero.ctaApk}
              </a>
              <button
                type="button"
                className="saas-btn outline lg"
                onClick={() => scrollToSection('cycles')}
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            <div className="saas-metrics">
              {t.hero.metrics.map((m) => (
                <div key={m.value}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Live App Preview Showcase */}
          <div className="saas-hero-visual">
            <div
              className="saas-preview-card"
              role="button"
              tabIndex={0}
              onClick={() => onLaunchApp('home')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onLaunchApp('home');
              }}
              aria-label={t.hero.previewAria}
            >
              <div className="saas-preview-bar">
                <span />
                <span />
                <span />
                <small>{t.hero.previewBar}</small>
              </div>
              <div className="saas-preview-stage">
                <img
                  src={HOME_ISLAND_IMAGE_URL}
                  alt={t.hero.previewAria}
                  className="saas-preview-bg"
                />
                <div className="saas-preview-mascots">
                  <CharacterMascot
                    character="girl"
                    mood="wave"
                    look="right"
                    height="clamp(88px, 20dvh, 148px)"
                  />
                  <CharacterMascot
                    character="boy"
                    mood="cheer"
                    look="left"
                    height="clamp(88px, 20dvh, 148px)"
                  />
                </div>
                <span className="saas-preview-play">{t.hero.previewPlay}</span>
              </div>
              <div className="saas-preview-chips">
                <span>
                  <EmojiArtwork emojis="🎤" size={16} /> {t.hero.chips[0]}
                </span>
                <span>
                  <EmojiArtwork emojis="🧩" size={16} /> {t.hero.chips[1]}
                </span>
                <span>
                  <EmojiArtwork emojis="✏️" size={16} /> {t.hero.chips[2]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISION 2: Services Section */}
      <section id="services" className="saas-division saas-section">
        <div className="saas-container">
          <div className="saas-section-head">
            <span className="saas-kicker">{t.servicesHead.kicker}</span>
            <h2>{t.servicesHead.title}</h2>
            <p>{t.servicesHead.desc}</p>
          </div>

          <div className="saas-services-grid">
            {t.services.map((srv) => (
              <button
                key={srv.title}
                type="button"
                className="saas-service-card"
                style={{ '--srv-col': srv.accent } as React.CSSProperties}
                onClick={() => onLaunchApp(srv.action)}
              >
                <div className="saas-service-top">
                  <span className="saas-service-ico">
                    <EmojiArtwork emojis={srv.icon} size={32} />
                  </span>
                  <div>
                    <h3>{srv.title}</h3>
                    <span className="saas-service-ar ar">{srv.ar}</span>
                  </div>
                </div>
                <p>{srv.desc}</p>
                <span className="saas-service-link">{t.servicesHead.cardCta}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DIVISION 3: Algerian Curriculum Cycles Section */}
      <section id="cycles" className="saas-division saas-section saas-section-tint">
        <div className="saas-container">
          <div className="saas-section-head">
            <span className="saas-kicker">{t.cyclesHead.kicker}</span>
            <h2>{t.cyclesHead.title}</h2>
            <p>{t.cyclesHead.desc}</p>
          </div>

          <div className="saas-cycle-tabs" role="tablist" aria-label={t.cyclesHead.tabsAria}>
            {t.cycles.map((c) => {
              const active = c.id === selectedCycle;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`saas-cycle-tab${active ? ' cur' : ''}`}
                  onClick={() => setSelectedCycle(c.id)}
                >
                  <b>{c.shortLabel}</b>
                  <small>{c.levels.join(' · ')}</small>
                </button>
              );
            })}
          </div>

          <div className="saas-cycle-panel">
            <div className="saas-cycle-info">
              <span className="saas-status-pill">{cycle.status}</span>
              <h3>{cycle.title}</h3>
              <p className="saas-cycle-ar ar">{cycle.ar}</p>
              <p className="saas-cycle-desc">{cycle.summary}</p>

              <ul className="saas-check-list">
                {cycle.highlights.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="saas-cycle-actions">
                <button
                  type="button"
                  className="saas-btn primary"
                  onClick={() => onLaunchApp(cycle.liveDemo ? 'home' : 'practice')}
                >
                  {cycle.ctaLabel} →
                </button>
                <button
                  type="button"
                  className="saas-btn outline"
                  onClick={() => scrollToSection('pricing')}
                >
                  {t.cyclesHead.secondaryCta}
                </button>
              </div>
            </div>

            <div className="saas-cycle-units">
              <div className="saas-mini-dash">
                <div className="saas-mini-dash-head">
                  <b>
                    {t.cyclesHead.dashPrefix}
                    {cycle.shortLabel}
                  </b>
                  <span>{t.cyclesHead.dashBadge}</span>
                </div>
                <div className="saas-unit-stack">
                  {cycle.sampleUnits.map((u) => (
                    <div key={u.code} className="saas-unit-row">
                      <span className="saas-unit-code">{u.code}</span>
                      <div>
                        <b>{u.name}</b>
                        <small>{u.skills}</small>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="saas-dash-progress">
                  <div>
                    <small>{t.cyclesHead.progressLabel}</small>
                    <strong>{t.cyclesHead.progressLevels}</strong>
                  </div>
                  <div className="saas-dash-bars" aria-hidden="true">
                    <span style={{ width: '88%', background: '#2ea344' }} />
                    <span style={{ width: '74%', background: '#1889b8' }} />
                    <span style={{ width: '92%', background: '#ef7b16' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISION 4: Partners Section */}
      <section id="partners" className="saas-division saas-section">
        <div className="saas-container">
          <div className="saas-section-head">
            <span className="saas-kicker">{t.partnersHead.kicker}</span>
            <h2>{t.partnersHead.title}</h2>
            <p>{t.partnersHead.desc}</p>
          </div>

          <div className="saas-partners-grid">
            {t.partners.map((p) => (
              <div key={p.name} className="saas-partner-card">
                <span className="saas-partner-badge" style={{ background: p.color }}>
                  {p.abbr}
                </span>
                <div>
                  <b>{p.name}</b>
                  <small>{p.role}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="saas-partner-banner">
            <div>
              <h3>{t.partnersHead.bannerTitle}</h3>
              <p>{t.partnersHead.bannerDesc}</p>
            </div>
            <button
              type="button"
              className="saas-btn primary"
              onClick={() => onLaunchApp('home')}
            >
              {t.partnersHead.bannerCta}
            </button>
          </div>
        </div>
      </section>

      {/* DIVISION 5: Subscriptions / Pricing Section */}
      <section id="pricing" className="saas-division saas-section saas-section-tint">
        <div className="saas-container">
          <div className="saas-section-head compact-head">
            <span className="saas-kicker">{t.pricingHead.kicker}</span>
            <h2>{t.pricingHead.title}</h2>
            <p>{t.pricingHead.desc}</p>

            <div
              className="saas-billing-toggle"
              role="group"
              aria-label={t.pricingHead.billingAria}
            >
              <button
                type="button"
                className={!annual ? 'cur' : ''}
                onClick={() => setAnnual(false)}
              >
                {t.pricingHead.monthly}
              </button>
              <button
                type="button"
                className={annual ? 'cur' : ''}
                onClick={() => setAnnual(true)}
              >
                {t.pricingHead.annual} <em>{t.pricingHead.saveTag}</em>
              </button>
            </div>
          </div>

          <div className="saas-pricing-grid">
            {t.plans.map((plan, index) => {
              const isFeatured = index === 1;
              const isFree = index === 0;
              const priceText = annual ? plan.priceAnnual : plan.priceMonthly;
              return (
                <article
                  key={plan.name}
                  className={`saas-price-card${isFeatured ? ' featured' : ''}`}
                >
                  {plan.badge && <span className="saas-pop-ribbon">{plan.badge}</span>}
                  <div className="saas-price-top">
                    <span className="saas-plan-tag">{plan.tag}</span>
                    <h3>{plan.name}</h3>
                    <div className="saas-price-val">
                      <b>{priceText}</b>
                      <span>
                        {plan.period} {annual && plan.annualNote ? plan.annualNote : ''}
                      </span>
                    </div>
                    <p>{plan.desc}</p>
                  </div>
                  <ul className="saas-price-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`saas-btn ${isFeatured ? 'primary' : 'outline'} full`}
                    onClick={() => {
                      if (isFree) {
                        onLaunchApp('home');
                      } else {
                        setChosenPlan(`${plan.modalTitle} (${priceText}${plan.period})`);
                      }
                    }}
                  >
                    {plan.cta}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="saas-footer">
        <div className="saas-container saas-footer-inner">
          <div className="saas-footer-brand">
            <img src="/assets/pwa/icon-192.png" alt="" className="saas-brand-logo" />
            <div>
              <b>DOULOUD · 5AP English</b>
              <p>{t.footer.desc}</p>
            </div>
          </div>
          <div className="saas-footer-links">
            <a
              href={apkDownloadUrl}
              download="Douloud.apk"
              className="saas-footer-download"
            >
              {t.footer.downloadApk}
            </a>
            <button type="button" onClick={() => onLaunchApp('home')}>
              {t.footer.openApp}
            </button>
            <button type="button" onClick={() => onLaunchApp('practice')}>
              {t.footer.practice}
            </button>
            <button type="button" onClick={() => onLaunchApp('pronunciation')}>
              {t.footer.pronunciation}
            </button>
            <button type="button" onClick={() => scrollToSection('pricing')}>
              {t.footer.pricing}
            </button>
          </div>
        </div>
        <div className="saas-container saas-footer-copy">
          <span>{t.footer.rights}</span>
          <span>{t.footer.contact}</span>
        </div>
      </footer>

      {/* Subscription / Partner Confirmation Modal */}
      {chosenPlan && (
        <div
          className="saas-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.modal.aria}
          onClick={() => setChosenPlan(null)}
        >
          <div className="saas-modal" onClick={(e) => e.stopPropagation()}>
            <div className="saas-modal-head">
              <EmojiArtwork emojis="⭐" size={36} />
              <h3>{chosenPlan}</h3>
            </div>
            <p>
              {t.modal.bodyStart}
              <strong>DOULOUD · 5AP</strong>
              {t.modal.bodyMid}
              <strong>Université Mohamed Boudiaf M&apos;sila 28000, Algérie</strong>
              {t.modal.bodyEnd}
            </p>
            <div className="saas-modal-actions">
              <button
                type="button"
                className="saas-btn primary"
                onClick={() => {
                  setChosenPlan(null);
                  onLaunchApp('home');
                }}
              >
                {t.modal.openDemo}
              </button>
              <button
                type="button"
                className="saas-btn outline"
                onClick={() => setChosenPlan(null)}
              >
                {t.modal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
