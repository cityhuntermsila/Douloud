import { MascotMood } from '../components/CharacterMascot';

export type SpeakerId = 'girl' | 'boy';

export interface IntroLine {
  speaker: SpeakerId;
  en: string;
  ar: string;
  mood: MascotMood;
}

export interface ActivityIntroPair {
  defaultSpeaker: SpeakerId;
  girl: Omit<IntroLine, 'speaker'>;
  boy: Omit<IntroLine, 'speaker'>;
}

export const HOME_INTRO: ActivityIntroPair = {
  defaultSpeaker: 'girl',
  girl: {
    en: "Welcome to DOULOUD for 5th Grade! I'm Lina. Choose an attraction to start!",
    ar: 'مرحباً بك في مشروع دولود للسنة الخامسة! أنا لينا. اختر نشاطاً لتبدأ!',
    mood: 'wave',
  },
  boy: {
    en: "Hi, I'm Amine! Click any attraction on the island to learn, play games, and speak English!",
    ar: 'أهلاً، أنا أمين! اضغط على أي نشاط في الجزيرة لتتعلّم وتلعب وتتحدّث بالإنجليزية!',
    mood: 'cheer',
  },
};

export const MAP_INTRO: ActivityIntroPair = {
  defaultSpeaker: 'boy',
  boy: {
    en: "Welcome to the Adventure Map! I'm Amine. Tap any of the six 5th Grade lessons to begin!",
    ar: 'مرحباً في خريطة المغامرة! أنا أمين. اضغط على أي درس من دروس السنة الخامسة لتبدأ!',
    mood: 'wave',
  },
  girl: {
    en: "I'm Lina! Earn three stars in each lesson to unlock the 5AP Grand Challenge!",
    ar: 'أنا لينا! اجمع 3 نجوم في كل درس لفتح التحدي الكبير للسنة الخامسة!',
    mood: 'cheer',
  },
};

export const LESSON_INTROS: ActivityIntroPair[] = [
  {
    defaultSpeaker: 'girl',
    girl: {
      en: "Lesson 1: Jobs and Occupations! I'm Lina. Tap any job word or sentence to hear it!",
      ar: 'الدرس 1: المهن والوظائف! أنا لينا. اضغط على أي مهنة أو جملة للاستماع!',
      mood: 'wave',
    },
    boy: {
      en: "Hi, I'm Amine! Listen to the jobs dialogue and read the grammar rules before the quiz!",
      ar: 'أهلاً، أنا أمين! استمع إلى حوار المهن واقرأ القواعد قبل الاختبار!',
      mood: 'cheer',
    },
  },
  {
    defaultSpeaker: 'boy',
    boy: {
      en: "Lesson 2: Hobbies! I'm Amine. Let's learn swimming, painting, and what you love doing!",
      ar: 'الدرس 2: الهوايات! أنا أمين. لنتعلّم السباحة والرسم وما تحبّ فعله!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Tap each hobby card, listen to key sentences, and act out the dialogue!",
      ar: 'أنا لينا! اضغط على كل بطاقة هواية واستمع إلى الجمل ومثّل الحوار!',
      mood: 'cheer',
    },
  },
  {
    defaultSpeaker: 'girl',
    girl: {
      en: "Lesson 3: My Town and Amenities! I'm Lina. Explore places like the library, hospital, and park!",
      ar: 'الدرس 3: مدينتي والمرافق! أنا لينا. استكشف المكتبة والمستشفى والحديقة!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Learn where places are with next to, opposite, between, and near!",
      ar: 'أنا أمين! تعلّم أماكن المرافق باستعمال حروف المكان بالإنجليزية!',
      mood: 'proud',
    },
  },
  {
    defaultSpeaker: 'boy',
    boy: {
      en: "Lesson 4: Directions and Road Signs! I'm Amine. Learn how to turn left, turn right, and go straight!",
      ar: 'الدرس 4: الاتجاهات وإشارات المرور! أنا أمين. تعلّم كيف ترشد الآخرين للطريق!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Tap the traffic signs and practice polite street directions with us!",
      ar: 'أنا لينا! اضغط على إشارات المرور وتدرّب على إعطاء الاتجاهات بأدب!',
      mood: 'cheer',
    },
  },
  {
    defaultSpeaker: 'girl',
    girl: {
      en: "Lesson 5: Holidays and Seasons! I'm Lina. Let's visit Bejaia, Taghit, Tikjda, and Timimoun!",
      ar: 'الدرس 5: العطل والفصول! أنا لينا. لنزر بجاية وتاغيت وتيكجدة وتيميمون!',
      mood: 'celebrate',
    },
    boy: {
      en: "I'm Amine! Explore summer, winter, and holiday postcards in Present Continuous!",
      ar: 'أنا أمين! استكشف الفصول الأربعة وبطاقات العطل بالزمن الحاضر المستمر!',
      mood: 'cheer',
    },
  },
  {
    defaultSpeaker: 'boy',
    boy: {
      en: "Lesson 6: Travelling! I'm Amine. Learn planes, trains, ships, and how we travel across continents!",
      ar: 'الدرس 6: السفر! أنا أمين. تعلّم وسائل النقل والسفر حول العالم!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Listen to travel questions with By and At, then try the quiz!",
      ar: 'أنا لينا! استمع لأسئلة السفر ثم اختبر معلوماتك!',
      mood: 'proud',
    },
  },
  {
    defaultSpeaker: 'girl',
    girl: {
      en: "Welcome to the 5AP Grand Challenge! I'm Lina. Review all units before your final quiz!",
      ar: 'مرحباً في التحدي الكبير للسنة الخامسة! أنا لينا. راجع كل الوحدات قبل الاختبار النهائي!',
      mood: 'celebrate',
    },
    boy: {
      en: "I'm Amine! You learned every unit—tap any review word and go win three gold stars!",
      ar: 'أنا أمين! لقد أنجزت جميع الدروس، هيا احصد النجوم الذهبية الثلاث!',
      mood: 'cheer',
    },
  },
];

export const LESSON_TAB_INTROS: Record<'words' | 'sentences' | 'dialogue' | 'grammar', IntroLine> = {
  words: {
    speaker: 'girl',
    en: "I'm Lina! Tap every illustrated word card to listen and practice.",
    ar: 'أنا لينا! اضغط على كل بطاقة كلمة للاستماع والترديد.',
    mood: 'wave',
  },
  sentences: {
    speaker: 'boy',
    en: "I'm Amine! Listen carefully to each key sentence from this lesson.",
    ar: 'أنا أمين! استمع جيداً إلى كل جملة مفتاحية في هذا الدرس.',
    mood: 'proud',
  },
  dialogue: {
    speaker: 'girl',
    en: "I'm Lina! Press Play Dialogue to listen and act it out with us!",
    ar: 'أنا لينا! اضغط تشغيل الحوار للاستماع وتمثيل المشهد معنا!',
    mood: 'cheer',
  },
  grammar: {
    speaker: 'boy',
    en: "I'm Amine! Here are the easy grammar rules to help you remember everything.",
    ar: 'أنا أمين! إليك قواعد الدرس المبسّطة لتتذكّر كل شيء بسهولة.',
    mood: 'thinking',
  },
};

export const PRACTICE_STEP_INTROS: Record<'reading' | 'gaps' | 'choose' | 'match', ActivityIntroPair> = {
  reading: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Practice Step 1: Reading True or False! I'm Lina. Listen to the story, then choose True or False!",
      ar: 'التمرين 1: القراءة وصح أو خطأ! أنا لينا. استمع للنص ثم اختر صحيح أو خطأ!',
      mood: 'wave',
    },
    boy: {
      en: "Tip from Amine: Tap the blue speaker button anytime to hear the whole passage again!",
      ar: 'نصيحة أمين: اضغط زر الصوت الأزرق في أي وقت لإعادة سماع النص كاملاً!',
      mood: 'proud',
    },
  },
  gaps: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Practice Step 2: Fill in the Gaps! I'm Amine. Pick the right word from the box for each blank!",
      ar: 'التمرين 2: ملء الفراغات! أنا أمين. اختر الكلمة المناسبة من الصندوق لكل فراغ!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Tap a sentence first if you want to select which blank to complete!",
      ar: 'أنا لينا! اضغط على أي جملة أولاً لتحديد الفراغ الذي تريد ملأه!',
      mood: 'thinking',
    },
  },
  choose: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Practice Step 3: Choose the Right Answer! I'm Lina. Read the sentence and pick the best grammar option!",
      ar: 'التمرين 3: اختر الإجابة الصحيحة! أنا لينا. اقرأ الجملة واختر القاعدة المناسبة!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Listen to the question and check am, is, are, in, at, or by carefully!",
      ar: 'أنا أمين! استمع للسؤال وانتبه للأفعال وحروف الجر!',
      mood: 'encourage',
    },
  },
  match: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Practice Step 4: Match the Pairs! I'm Amine. Tap one item on the left and its match on the right!",
      ar: 'التمرين 4: ربط الأزواج! أنا أمين. اضغط على عنصر من اليسار وما يناسبه من اليمين!',
      mood: 'cheer',
    },
    girl: {
      en: "I'm Lina! Match all pairs cleanly to earn three bright stars for this lesson!",
      ar: 'أنا لينا! اربط كل الأزواج بنجاح لتحصل على ثلاث نجوم!',
      mood: 'celebrate',
    },
  },
};

export const PRONUN_TAB_INTROS: Record<'sounds' | 'classify' | 'intonation', ActivityIntroPair> = {
  sounds: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Welcome to Pronunciation Studio! I'm Lina. Listen to the target sounds, then speak into the microphone!",
      ar: 'مرحباً في استوديو النطق! أنا لينا. استمع إلى الأصوات المستهدفة ثم انطقها بالميكروفون!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Try the minimal pairs and the fun tongue twister below to sharpen your accent!",
      ar: 'أنا أمين! جرّب الأزواج المتقاربة وجملة النطق السريعة في الأسفل!',
      mood: 'cheer',
    },
  },
  classify: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Let's Classify the Sounds! I'm Amine. Pick a word from the bank, then tap the matching sound basket!",
      ar: 'لنصنّف الأصوات! أنا أمين. اختر كلمة ثم اضغط على سلة الصوت المطابق!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Tap any word in the bank if you want to hear its sound again before sorting it.",
      ar: 'أنا لينا! يمكنك سماع أي كلمة قبل وضعها في السلة الصحيحة.',
      mood: 'thinking',
    },
  },
  intonation: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Rising and Falling Intonation! I'm Lina. Listen to how the voice goes up for yes-no questions and down for statements!",
      ar: 'التنغيم الصاعد والهابط! أنا لينا. استمع لصعود الصوت في أسئلة نعم/لا وهبوطه في الجمل!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Tap each sentence to hear it, then pick rising or falling arrow in the quiz!",
      ar: 'أنا أمين! اضغط على كل جملة للاستماع، ثم اختر السهم الصاعد أو الهابط!',
      mood: 'proud',
    },
  },
};

export const GAME_TAB_INTROS: Record<'riddles' | 'odd' | 'scramble' | 'memory' | 'townmap' | 'dress' | 'cleanbay', ActivityIntroPair> = {
  riddles: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Welcome to Fun Games! I'm Amine. Let's play Who Am I? Read the clue and guess the job, place, or holiday item!",
      ar: 'مرحباً في الألعاب الممتعة! أنا أمين. هيا نلعب من أنا؟ اقرأ التلميح وخمّن الإجابة!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Tap the speaker button if you want me to read the riddle aloud for you!",
      ar: 'أنا لينا! اضغط على مكبّر الصوت لسماع اللغز مسموعاً!',
      mood: 'cheer',
    },
  },
  odd: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Game 2: Odd One Out! I'm Lina. Three words belong to one family—find the one word that is different!",
      ar: 'اللعبة 2: الكلمة الدخيلة! أنا لينا. ابحث عن الكلمة التي لا تنتمي للمجموعة!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Compare jobs, hobbies, places, and seasons to spot the odd word quickly!",
      ar: 'أنا أمين! قارن بين المهن والهوايات والأماكن لتكتشف الكلمة الدخيلة بسرعة!',
      mood: 'thinking',
    },
  },
  scramble: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Game 3: Word Scramble! I'm Amine. Tap the mixed letters in order to spell the English word!",
      ar: 'اللعبة 3: ترتيب الحروف! أنا أمين. اضغط على الحروف المبعثرة بالترتيب لتكوين الكلمة!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Listen to the Arabic hint and tap Check when your word is ready!",
      ar: 'أنا لينا! استعن بالمعنى العربي واضغط تحقّق عندما تكمل الكلمة!',
      mood: 'cheer',
    },
  },
  memory: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Game 4: Memory Cards! I'm Lina. Flip two cards at a time to match each picture with its English word!",
      ar: 'اللعبة 4: بطاقات الذاكرة! أنا لينا. اقلب بطاقتين لمطابقة كل صورة بكلمتها الإنجليزية!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Switch between the Jobs deck and the Hobbies deck anytime you like!",
      ar: 'أنا أمين! يمكنك التبديل بين مجموعة المهن ومجموعة الهوايات في أي وقت!',
      mood: 'proud',
    },
  },
  townmap: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Game 5: Interactive Town Map! I'm Amine. Read or listen to the directions and tap the right building on the map!",
      ar: 'اللعبة 5: خريطة المدينة التفاعلية! أنا أمين. اتّبع الاتجاهات واضغط على المبنى الصحيح في الخريطة!',
      mood: 'celebrate',
    },
    girl: {
      en: "I'm Lina! Look closely at the roads and landmarks—you have nine town missions to complete!",
      ar: 'أنا لينا! انتبه إلى الشوارع والمعالم لتكمل المهام التسع بنجاح!',
      mood: 'cheer',
    },
  },
  dress: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Game 6: Dressing Room! I'm Amine. Read or listen to each worker's description and dress them up!",
      ar: 'اللعبة 6: غرفة الملابس! أنا أمين. اقرأ أو استمع لوصف كل مهنة وألبس الشخصية بشكل صحيح!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Match the hat, clothes, and tool for every job, or try Crazy Mix!",
      ar: 'أنا لينا! طابق القبعة والملابس والأداة لكل مهنة، أو جرّب الخلطة المجنونة!',
      mood: 'cheer',
    },
  },
  cleanbay: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Game 7: Clean the Bay! I'm Amine. Help the dustman sort plastic, glass, metal, paper, and food into the right bins!",
      ar: 'اللعبة 7: هيّا ننظّف الخليج! أنا أمين. ساعد عامل النظافة على فرز النفايات في الحاويات الصحيحة!',
      mood: 'cheer',
    },
    girl: {
      en: "I'm Lina! Clean the beach, the park, and the school yard to recycle rubbish into new things!",
      ar: 'أنا لينا! نظّف الشاطئ والحديقة وساحة المدرسة لصنع أشياء جديدة من النفايات!',
      mood: 'wave',
    },
  },
};

export const SITUATION_MODE_INTROS: Record<'scenes' | 'stories', ActivityIntroPair> = {
  scenes: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Welcome to Describe a Situation! I'm Lina. Answer the questions, order the sentence, and write your own scene description!",
      ar: 'مرحباً في وصف الموقف! أنا لينا. أجب عن الأسئلة ورتّب الجملة ثم اكتب وصف المشهد!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Explore all nine scenes and listen to the model answer whenever you want help!",
      ar: 'أنا أمين! استكشف المشاهد التسعة واستمع إلى الإجابة النموذجية متى أردت!',
      mood: 'proud',
    },
  },
  stories: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Welcome to Picture Stories! I'm Amine. Tap each comic panel to listen, then solve True or False and put the story in order!",
      ar: 'مرحباً في القصص المصوّرة! أنا أمين. اضغط على كل مشهد للاستماع ثم أجب عن الأسئلة ورتّب القصة!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Enjoy all three 5th Grade stories and remember what happens first, next, and at the end!",
      ar: 'أنا لينا! استمتع بالقصص الثلاث وتذكّر تسلسل الأحداث من البداية إلى النهاية!',
      mood: 'cheer',
    },
  },
};

export const WRITING_TAB_INTROS: Record<
  'reorder' | 'punctuation' | 'separate' | 'mistakes' | 'cards' | 'dictation',
  ActivityIntroPair
> = {
  reorder: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Welcome to Writing Lab! I'm Lina. Tap the word chips in the right order to build a correct sentence!",
      ar: 'مرحباً في مختبر الكتابة! أنا لينا. اضغط على الكلمات بالترتيب لتكوين جملة صحيحة!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Start with a capital letter and finish with a full stop or question mark!",
      ar: 'أنا أمين! ابدأ بالحرف الكبير وأنهِ الجملة بنقطة أو علامة استفهام!',
      mood: 'proud',
    },
  },
  punctuation: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Skill 2: Capitals and Punctuation! I'm Amine. Fix the capital letters, commas, full stops, and question marks!",
      ar: 'المهارة 2: الحروف الكبيرة والترقيم! أنا أمين. صحّح الحروف الكبيرة وعلامات الترقيم!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Remember names of people, cities, and the word I always start with a capital letter!",
      ar: 'أنا لينا! تذكّر أن أسماء الأشخاص والمدن وضمير المتكلم تبدأ دائماً بحرف كبير!',
      mood: 'thinking',
    },
  },
  separate: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Skill 3: Separate the Words! I'm Lina. The words are stuck together—type the sentence with clean spaces!",
      ar: 'المهارة 3: فصل الكلمات! أنا لينا. الكلمات ملتصقة، أعد كتابتها بفراغات واضحة!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Tap Listen if you want to hear where each word begins and ends!",
      ar: 'أنا أمين! اضغط للاستماع إذا أردت معرفة حدود كل كلمة بسهولة!',
      mood: 'cheer',
    },
  },
  mistakes: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Skill 4: Spot and Fix the Mistake! I'm Amine. Find the grammar or spelling mistake and write the right sentence!",
      ar: 'المهارة 4: اكتشف الخطأ وصحّحه! أنا أمين. جد الخطأ النحوي أو الإملائي واكتب الجملة الصحيحة!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! Check is or are, a or an, and verb endings carefully!",
      ar: 'أنا لينا! راقب جيداً صيغة الجمع والمفرد وأدوات النكرة!',
      mood: 'thinking',
    },
  },
  cards: {
    defaultSpeaker: 'girl',
    girl: {
      en: "Skill 5: Writing Cards! I'm Lina. Read the identity card, check the template, and write your paragraph!",
      ar: 'المهارة 5: بطاقات التعبير الكتابي! أنا لينا. اقرأ البطاقة والنموذج ثم اكتب فقرتك!',
      mood: 'wave',
    },
    boy: {
      en: "I'm Amine! Use the green checklist to make sure your capital letters, spelling, and punctuation are perfect!",
      ar: 'أنا أمين! استخدم قائمة المراجعة الخضراء لتتأكّد من جودة فقرتك!',
      mood: 'celebrate',
    },
  },
  dictation: {
    defaultSpeaker: 'boy',
    boy: {
      en: "Skill 6: Audio Dictation! I'm Amine. Listen carefully and type the exact English sentence you hear!",
      ar: 'المهارة 6: الإملاء المسموع! أنا أمين. استمع جيداً واكتب الجملة الإنجليزية كما تسمعها!',
      mood: 'wave',
    },
    girl: {
      en: "I'm Lina! You can switch to Slow speed anytime to hear every word clearly!",
      ar: 'أنا لينا! يمكنك تفعيل السرعة البطيئة في أي وقت لسماع كل كلمة بوضوح!',
      mood: 'proud',
    },
  },
};
