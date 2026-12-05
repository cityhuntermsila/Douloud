// Auto-extracted from the official 50-page English Fun Fair 5AP Word workbook (.docx)
export interface WorkbookVocab {
  icon: string;
  w: string;
  ar: string;
}

export interface WorkbookSentence {
  en: string;
  ar: string;
}

export interface WorkbookDialogueLine {
  icon: string;
  speaker: string;
  text: string;
}

export interface WorkbookGrammarBox {
  title: string;
  ar: string;
  lines: string[];
}

export interface WorkbookLesson5AP {
  num: number;
  icon: string;
  title: string;
  ar: string;
  seqMeta: string;
  words: WorkbookVocab[];
  subGroupTitle: string;
  subWords: WorkbookVocab[];
  keySentences: WorkbookSentence[];
  dialogue: WorkbookDialogueLine[];
  grammar: WorkbookGrammarBox[];
}

export interface WorkbookPractice5AP {
  lessonNum: number;
  title: string;
  ar: string;
  reading: {
    title: string;
    text: string;
    trueFalse: Array<{ statement: string; answer: boolean }>;
  };
  fillGaps: {
    wordBox: string[];
    items: Array<{ sentence: string; answer: string }>;
  };
  choose: Array<{ prompt: string; options: string[]; answer: string }>;
  match: Array<{ left: string; right: string }>;
}

export interface WorkbookPronunGroup5AP {
  id: string;
  title: string;
  ar: string;
  leftSymbol: string;
  rightSymbol: string;
  leftDescEn: string;
  rightDescEn: string;
  leftDescAr: string;
  rightDescAr: string;
  leftWords: string[];
  rightWords: string[];
  tongueTwister: string;
  minimalPairs: Array<{ left: string; right: string }>;
  classifyWords: string[];
  classifyLeft: string[];
  classifyRight: string[];
}

export interface WorkbookScene5AP {
  num: number;
  title: string;
  ar: string;
  banner: string;
  keyWords: string[];
  questions: Array<{ q: string; options: string[]; answer: string }>;
  wordOrders: Array<{ tokens: string[]; answer: string }>;
  modelAnswer: string;
}

export interface WorkbookStory5AP {
  num: number;
  title: string;
  ar: string;
  panels: Array<{ icons: string; en: string }>;
  trueFalse: Array<{ statement: string; answer: boolean }>;
}

export interface WorkbookCard5AP {
  num: number;
  title: string;
  fields: Array<{ label: string; value: string }>;
  template: string;
  goalPrompt: string;
  modelAnswer: string;
}

export const LESSONS_5AP: WorkbookLesson5AP[] = [
  {
    "num": 1,
    "icon": "👷",
    "title": "Jobs & Occupations",
    "ar": "المهن والوظائف · المهن والهوايات",
    "seqMeta": "Sequence 1 · Term 1 · Jobs, Occupations & Hobbies",
    "words": [
      {
        "icon": "👨‍🌾",
        "w": "farmer",
        "ar": "فلاح"
      },
      {
        "icon": "👮",
        "w": "policeman",
        "ar": "شرطي"
      },
      {
        "icon": "👩‍🏫",
        "w": "teacher",
        "ar": "معلّم"
      },
      {
        "icon": "🚒",
        "w": "fireman",
        "ar": "رجل إطفاء"
      },
      {
        "icon": "👨‍⚕️",
        "w": "doctor",
        "ar": "طبيب"
      },
      {
        "icon": "💈",
        "w": "barber",
        "ar": "حلاّق"
      },
      {
        "icon": "🦷",
        "w": "dentist",
        "ar": "طبيب أسنان"
      },
      {
        "icon": "👨‍✈️",
        "w": "pilot",
        "ar": "طيّار"
      },
      {
        "icon": "👩‍⚕️",
        "w": "nurse",
        "ar": "ممرّضة"
      },
      {
        "icon": "🎨",
        "w": "painter",
        "ar": "رسّام"
      },
      {
        "icon": "🔧",
        "w": "mechanic",
        "ar": "ميكانيكي"
      },
      {
        "icon": "🏺",
        "w": "potter",
        "ar": "خزّاف"
      },
      {
        "icon": "👷",
        "w": "builder",
        "ar": "بنّاء"
      },
      {
        "icon": "👨‍🍳",
        "w": "chef",
        "ar": "طبّاخ"
      },
      {
        "icon": "🌷",
        "w": "gardener",
        "ar": "بستاني"
      },
      {
        "icon": "⚙️",
        "w": "engineer",
        "ar": "مهندس"
      },
      {
        "icon": "🧵",
        "w": "tailor",
        "ar": "خيّاط"
      },
      {
        "icon": "🎻",
        "w": "musician",
        "ar": "موسيقي"
      },
      {
        "icon": "🥖",
        "w": "baker",
        "ar": "خبّاز"
      },
      {
        "icon": "🛡️",
        "w": "gendarme",
        "ar": "دركي"
      },
      {
        "icon": "🎙️",
        "w": "journalist",
        "ar": "صحفي"
      },
      {
        "icon": "🧹",
        "w": "dustman",
        "ar": "عامل نظافة"
      },
      {
        "icon": "🩺",
        "w": "surgeon",
        "ar": "جرّاح"
      },
      {
        "icon": "📐",
        "w": "architect",
        "ar": "مهندس معماري"
      }
    ],
    "subGroupTitle": "Places of work",
    "subWords": [
      {
        "icon": "🏫",
        "w": "school",
        "ar": "مدرسة"
      },
      {
        "icon": "🏥",
        "w": "hospital",
        "ar": "مستشفى"
      },
      {
        "icon": "🌾",
        "w": "farm",
        "ar": "مزرعة"
      },
      {
        "icon": "🚗",
        "w": "garage",
        "ar": "مرآب"
      },
      {
        "icon": "🏢",
        "w": "office",
        "ar": "مكتب"
      },
      {
        "icon": "📺",
        "w": "TV station",
        "ar": "محطة تلفزيون"
      },
      {
        "icon": "🥐",
        "w": "bakery",
        "ar": "مخبزة"
      },
      {
        "icon": "🧶",
        "w": "workshop",
        "ar": "ورشة"
      },
      {
        "icon": "🚓",
        "w": "police station",
        "ar": "مركز شرطة"
      },
      {
        "icon": "🍽️",
        "w": "restaurant",
        "ar": "مطعم"
      }
    ],
    "keySentences": [
      {
        "en": "What is his job?",
        "ar": "ما هي مهنته؟"
      },
      {
        "en": "He is a mechanic.",
        "ar": "هو ميكانيكي."
      },
      {
        "en": "What do you do?",
        "ar": "ماذا تعمل؟"
      },
      {
        "en": "I am a teacher. I teach English.",
        "ar": "أنا معلّم. أدرّس الإنجليزية."
      },
      {
        "en": "Is she a doctor?",
        "ar": "هل هي طبيبة؟"
      },
      {
        "en": "Yes, she is. / No, she isn't.",
        "ar": "نعم هي كذلك / لا ليست كذلك"
      },
      {
        "en": "Where does he work?",
        "ar": "أين يعمل؟"
      },
      {
        "en": "He works in a garage.",
        "ar": "يعمل في مرآب."
      },
      {
        "en": "She works at a TV station.",
        "ar": "تعمل في محطة تلفزيون."
      }
    ],
    "dialogue": [
      {
        "icon": "🧒",
        "speaker": "Rami",
        "text": "Hello, I am Rami."
      },
      {
        "icon": "👨",
        "speaker": "Mr Samir",
        "text": "Hi, Rami."
      },
      {
        "icon": "🧒",
        "speaker": "Rami",
        "text": "Are you a teacher?"
      },
      {
        "icon": "👨",
        "speaker": "Mr Samir",
        "text": "No, I'm not. I am a journalist."
      },
      {
        "icon": "🧒",
        "speaker": "Rami",
        "text": "What do you do?"
      },
      {
        "icon": "👨",
        "speaker": "Mr Samir",
        "text": "I report news."
      },
      {
        "icon": "🧒",
        "speaker": "Rami",
        "text": "Where do you work?"
      },
      {
        "icon": "👨",
        "speaker": "Mr Samir",
        "text": "I work at a TV station."
      },
      {
        "icon": "🧒",
        "speaker": "Rami",
        "text": "Great! Glad to meet you, Mr Samir."
      },
      {
        "icon": "👨",
        "speaker": "Mr Samir",
        "text": "Pleased to meet you, Rami."
      }
    ],
    "grammar": [
      {
        "title": "a / an",
        "ar": "نستعمل an قبل الكلمة التي تبدأ بحرف صوتي (a, e, i, o, u)",
        "lines": [
          "Use an before a vowel sound. Use a before the other sounds.",
          "• a doctor · a teacher · a pilot",
          "• an engineer · an architect"
        ]
      },
      {
        "title": "am / is / are",
        "ar": "فعل الكينونة مع الضمائر",
        "lines": [
          "I am · he / she / it is · we / you / they are",
          "• I am a nurse. = I'm a nurse.",
          "• He is a pilot. = He's a pilot.",
          "• They are farmers. = They're farmers."
        ]
      },
      {
        "title": "he works / she teaches",
        "ar": "نضيف s للفعل مع he / she / it",
        "lines": [
          "With he, she, it the verb takes -s or -es.",
          "• I work → he works",
          "• I fix → he fixes",
          "• I teach → she teaches"
        ]
      },
      {
        "title": "in / at",
        "ar": "حروف الجرّ للمكان",
        "lines": [
          "He works in a garage. She works at a TV station.",
          "• in a hospital · in a farm",
          "• at school · at a TV station"
        ]
      }
    ]
  },
  {
    "num": 2,
    "icon": "🎨",
    "title": "Hobbies",
    "ar": "الهوايات · المهن والهوايات",
    "seqMeta": "Sequence 1 · Term 1 · Jobs, Occupations & Hobbies",
    "words": [
      {
        "icon": "⚽",
        "w": "playing football",
        "ar": "لعب كرة القدم"
      },
      {
        "icon": "⛺",
        "w": "camping",
        "ar": "التخييم"
      },
      {
        "icon": "🏀",
        "w": "playing basketball",
        "ar": "لعب كرة السلة"
      },
      {
        "icon": "🎣",
        "w": "fishing",
        "ar": "الصيد"
      },
      {
        "icon": "🎾",
        "w": "playing tennis",
        "ar": "لعب التنس"
      },
      {
        "icon": "⛷️",
        "w": "skiing",
        "ar": "التزلّج"
      },
      {
        "icon": "🚲",
        "w": "riding a bike",
        "ar": "ركوب الدراجة"
      },
      {
        "icon": "♟️",
        "w": "playing chess",
        "ar": "لعب الشطرنج"
      },
      {
        "icon": "🎨",
        "w": "painting",
        "ar": "الرسم"
      },
      {
        "icon": "🖍️",
        "w": "colouring",
        "ar": "التلوين"
      },
      {
        "icon": "🏊",
        "w": "swimming",
        "ar": "السباحة"
      },
      {
        "icon": "🐦",
        "w": "feeding animals",
        "ar": "إطعام الحيوانات"
      },
      {
        "icon": "📷",
        "w": "taking photos",
        "ar": "التقاط الصور"
      },
      {
        "icon": "🐎",
        "w": "riding horses",
        "ar": "ركوب الخيل"
      },
      {
        "icon": "📚",
        "w": "reading",
        "ar": "القراءة"
      },
      {
        "icon": "🎮",
        "w": "playing video games",
        "ar": "ألعاب الفيديو"
      },
      {
        "icon": "🧶",
        "w": "knitting",
        "ar": "الحياكة"
      },
      {
        "icon": "🏃",
        "w": "jogging",
        "ar": "الجري"
      }
    ],
    "subGroupTitle": "Days of the week",
    "subWords": [
      {
        "icon": "1️⃣",
        "w": "Sunday",
        "ar": "الأحد"
      },
      {
        "icon": "2️⃣",
        "w": "Monday",
        "ar": "الاثنين"
      },
      {
        "icon": "3️⃣",
        "w": "Tuesday",
        "ar": "الثلاثاء"
      },
      {
        "icon": "4️⃣",
        "w": "Wednesday",
        "ar": "الأربعاء"
      },
      {
        "icon": "5️⃣",
        "w": "Thursday",
        "ar": "الخميس"
      },
      {
        "icon": "6️⃣",
        "w": "Friday",
        "ar": "الجمعة"
      },
      {
        "icon": "7️⃣",
        "w": "Saturday",
        "ar": "السبت"
      },
      {
        "icon": "🎉",
        "w": "weekend",
        "ar": "عطلة نهاية الأسبوع"
      }
    ],
    "keySentences": [
      {
        "en": "What is your favourite hobby?",
        "ar": "ما هي هوايتك المفضّلة؟"
      },
      {
        "en": "My favourite hobby is swimming.",
        "ar": "هوايتي المفضّلة هي السباحة."
      },
      {
        "en": "Do you like playing video games?",
        "ar": "هل تحبّ ألعاب الفيديو؟"
      },
      {
        "en": "Yes, I do. / No, I don't. I prefer reading.",
        "ar": "نعم / لا، أفضّل القراءة."
      },
      {
        "en": "I like playing football in the park.",
        "ar": "أحبّ لعب الكرة في الحديقة."
      },
      {
        "en": "I love watching TV at night.",
        "ar": "أحبّ مشاهدة التلفاز ليلاً."
      },
      {
        "en": "I prefer riding my bike on Saturday.",
        "ar": "أفضّل ركوب دراجتي يوم السبت."
      },
      {
        "en": "Fantastic!",
        "ar": "رائع!"
      }
    ],
    "dialogue": [
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "Hi Adam! What is your favourite hobby?"
      },
      {
        "icon": "👦",
        "speaker": "Adam",
        "text": "My favourite hobby is playing chess."
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "Do you like swimming?"
      },
      {
        "icon": "👦",
        "speaker": "Adam",
        "text": "No, I don't. I prefer reading. And you?"
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "I love painting. I paint flowers on Fridays."
      },
      {
        "icon": "👦",
        "speaker": "Adam",
        "text": "Fantastic!"
      }
    ],
    "grammar": [
      {
        "title": "like / love / enjoy / prefer + ing",
        "ar": "بعد هذه الأفعال نضيف ing للفعل",
        "lines": [
          "I like playing. She loves painting.",
          "• I enjoy reading.",
          "• He prefers swimming.",
          "• We love camping."
        ]
      },
      {
        "title": "Do you like…?",
        "ar": "السؤال بنعم أو لا",
        "lines": [
          "Do you like…? → Yes, I do. / No, I don't.",
          "• Do you like fishing? No, I don't. I prefer skiing."
        ]
      },
      {
        "title": "on / at / in",
        "ar": "حروف الجرّ للزمان والمكان",
        "lines": [
          "on + day · at + night · in + place",
          "• on Saturday · on Fridays · on weekends",
          "• at night",
          "• in the park"
        ]
      },
      {
        "title": "he likes / she enjoys",
        "ar": "مع he / she نضيف s",
        "lines": [
          "My brother likes chess. Nada enjoys colouring.",
          "• I like → he likes",
          "• I enjoy → she enjoys"
        ]
      }
    ]
  },
  {
    "num": 3,
    "icon": "🏙️",
    "title": "My Town: Amenities",
    "ar": "المدينة والمرافق · المدينة، الاتجاهات والإشارات",
    "seqMeta": "Sequence 2 · Term 2 · Hometown: Amenities, Directions & Signs",
    "words": [
      {
        "icon": "🏫",
        "w": "school",
        "ar": "مدرسة"
      },
      {
        "icon": "🏬",
        "w": "mall",
        "ar": "مركز تجاري"
      },
      {
        "icon": "🏥",
        "w": "hospital",
        "ar": "مستشفى"
      },
      {
        "icon": "📚",
        "w": "library",
        "ar": "مكتبة"
      },
      {
        "icon": "🛒",
        "w": "shop",
        "ar": "متجر"
      },
      {
        "icon": "🕌",
        "w": "mosque",
        "ar": "مسجد"
      },
      {
        "icon": "🍽️",
        "w": "restaurant",
        "ar": "مطعم"
      },
      {
        "icon": "☕",
        "w": "café",
        "ar": "مقهى"
      },
      {
        "icon": "🌳",
        "w": "park",
        "ar": "حديقة"
      },
      {
        "icon": "🏦",
        "w": "bank",
        "ar": "بنك"
      },
      {
        "icon": "🥩",
        "w": "the butcher's",
        "ar": "الجزّار"
      },
      {
        "icon": "🏛️",
        "w": "museum",
        "ar": "متحف"
      },
      {
        "icon": "🥖",
        "w": "the baker's",
        "ar": "الخبّاز"
      },
      {
        "icon": "🏟️",
        "w": "stadium",
        "ar": "ملعب"
      },
      {
        "icon": "🍎",
        "w": "the grocer's",
        "ar": "البقّال"
      },
      {
        "icon": "🏨",
        "w": "hotel",
        "ar": "فندق"
      },
      {
        "icon": "📮",
        "w": "post office",
        "ar": "مكتب البريد"
      },
      {
        "icon": "💐",
        "w": "the florist's",
        "ar": "بائع الزهور"
      },
      {
        "icon": "⛽",
        "w": "petrol station",
        "ar": "محطة الوقود"
      },
      {
        "icon": "🧸",
        "w": "toyshop",
        "ar": "متجر الألعاب"
      }
    ],
    "subGroupTitle": "Prepositions of place",
    "subWords": [
      {
        "icon": "↔️",
        "w": "next to",
        "ar": "بجانب"
      },
      {
        "icon": "⏸️",
        "w": "between",
        "ar": "بين"
      },
      {
        "icon": "🔁",
        "w": "opposite",
        "ar": "مقابل"
      },
      {
        "icon": "⬇️",
        "w": "in front of",
        "ar": "أمام"
      },
      {
        "icon": "⬆️",
        "w": "behind",
        "ar": "خلف"
      },
      {
        "icon": "📥",
        "w": "in",
        "ar": "في"
      }
    ],
    "keySentences": [
      {
        "en": "Is there a café nearby?",
        "ar": "هل يوجد مقهى قريب؟"
      },
      {
        "en": "Yes, there is. / No, there isn't.",
        "ar": "نعم يوجد / لا يوجد"
      },
      {
        "en": "Are there parks in your town?",
        "ar": "هل توجد حدائق في مدينتك؟"
      },
      {
        "en": "Yes, there are. / No, there aren't.",
        "ar": "نعم توجد / لا توجد"
      },
      {
        "en": "Where is the post office?",
        "ar": "أين مكتب البريد؟"
      },
      {
        "en": "It is next to the bank.",
        "ar": "إنه بجانب البنك."
      },
      {
        "en": "The school is between the mosque and the park.",
        "ar": "المدرسة بين المسجد والحديقة."
      },
      {
        "en": "What a beautiful park!",
        "ar": "يا لها من حديقة جميلة!"
      }
    ],
    "dialogue": [
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "Excuse me! Is there a toyshop nearby?"
      },
      {
        "icon": "👩",
        "speaker": "Yasmine",
        "text": "Yes, there is."
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "Where is it?"
      },
      {
        "icon": "👩",
        "speaker": "Yasmine",
        "text": "It is next to the florist's."
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "Thank you."
      },
      {
        "icon": "👩",
        "speaker": "Yasmine",
        "text": "You are welcome."
      }
    ],
    "grammar": [
      {
        "title": "There is / There are",
        "ar": "يوجد (مفرد) / توجد (جمع)",
        "lines": [
          "There is a park. There are two schools.",
          "• Is there a bank? Yes, there is.",
          "• Are there shops? No, there aren't."
        ]
      },
      {
        "title": "Where is…?",
        "ar": "السؤال عن المكان",
        "lines": [
          "Where is the hospital? It is next to the school.",
          "• Where is the café? It is opposite the park."
        ]
      },
      {
        "title": "Prepositions of place",
        "ar": "حروف الجرّ للمكان",
        "lines": [
          "next to · between · opposite · in front of · behind",
          "• The bank is between the café and the mosque.",
          "• My house is behind the hospital."
        ]
      },
      {
        "title": "The baker's ('s)",
        "ar": "'s تعني المحلّ أو الملكية",
        "lines": [
          "the baker's = the baker's shop · Samir's house",
          "• I buy bread at the baker's.",
          "• This is Lina's school."
        ]
      }
    ]
  },
  {
    "num": 4,
    "icon": "🚦",
    "title": "Directions & Signs",
    "ar": "الاتجاهات والإشارات · المدينة، الاتجاهات والإشارات",
    "seqMeta": "Sequence 2 · Term 2 · Hometown: Amenities, Directions & Signs",
    "words": [
      {
        "icon": "⬆️",
        "w": "go straight ahead",
        "ar": "امشِ إلى الأمام"
      },
      {
        "icon": "🌉",
        "w": "bridge",
        "ar": "جسر"
      },
      {
        "icon": "⬅️",
        "w": "turn left",
        "ar": "انعطف يساراً"
      },
      {
        "icon": "📐",
        "w": "the corner",
        "ar": "الزاوية"
      },
      {
        "icon": "➡️",
        "w": "turn right",
        "ar": "انعطف يميناً"
      },
      {
        "icon": "🚇",
        "w": "subway",
        "ar": "نفق للراجلين"
      },
      {
        "icon": "1️⃣",
        "w": "the first turning",
        "ar": "المنعطف الأول"
      },
      {
        "icon": "🚶",
        "w": "sidewalk",
        "ar": "الرصيف"
      },
      {
        "icon": "2️⃣",
        "w": "the second turning",
        "ar": "المنعطف الثاني"
      },
      {
        "icon": "🛣️",
        "w": "road",
        "ar": "طريق"
      },
      {
        "icon": "✖️",
        "w": "cross the road",
        "ar": "اعبر الطريق"
      },
      {
        "icon": "🛑",
        "w": "stop sign",
        "ar": "إشارة قف"
      },
      {
        "icon": "🚦",
        "w": "traffic lights",
        "ar": "إشارات المرور"
      },
      {
        "icon": "⤴️",
        "w": "up the road",
        "ar": "أعلى الطريق"
      },
      {
        "icon": "🚸",
        "w": "pedestrian crossing",
        "ar": "ممرّ الراجلين"
      },
      {
        "icon": "⤵️",
        "w": "down the road",
        "ar": "أسفل الطريق"
      }
    ],
    "subGroupTitle": "Polite words",
    "subWords": [
      {
        "icon": "🙋",
        "w": "Excuse me!",
        "ar": "عفواً!"
      },
      {
        "icon": "🙏",
        "w": "please",
        "ar": "من فضلك"
      },
      {
        "icon": "😊",
        "w": "Thank you!",
        "ar": "شكراً!"
      },
      {
        "icon": "🤝",
        "w": "You're welcome.",
        "ar": "على الرحب والسعة"
      }
    ],
    "keySentences": [
      {
        "en": "Excuse me, can you show me the way to the park, please?",
        "ar": "عفواً، هل يمكنك أن تدلّني على طريق الحديقة؟"
      },
      {
        "en": "Go straight ahead.",
        "ar": "امشِ مباشرة إلى الأمام."
      },
      {
        "en": "Turn left. / Turn right.",
        "ar": "انعطف يساراً / يميناً."
      },
      {
        "en": "Take the first turning on the right.",
        "ar": "خذ المنعطف الأول على اليمين."
      },
      {
        "en": "Cross at the pedestrian crossing.",
        "ar": "اعبر من ممرّ الراجلين."
      },
      {
        "en": "It is at the corner of the street.",
        "ar": "إنه في زاوية الشارع."
      },
      {
        "en": "Go up the road.",
        "ar": "اصعد الطريق."
      },
      {
        "en": "Oh, that's easy. Thank you!",
        "ar": "هذا سهل، شكراً!"
      }
    ],
    "dialogue": [
      {
        "icon": "🧔",
        "speaker": "Passer-by",
        "text": "Excuse me madam, can you show me the way to the post office, please?"
      },
      {
        "icon": "👩",
        "speaker": "Hiba",
        "text": "Yes, of course. Go up this road."
      },
      {
        "icon": "👩",
        "speaker": "Hiba",
        "text": "Cross at the pedestrian crossing."
      },
      {
        "icon": "👩",
        "speaker": "Hiba",
        "text": "It is at the corner of Hassiba Benbouali road."
      },
      {
        "icon": "🧔",
        "speaker": "Passer-by",
        "text": "Oh, that's easy. Thank you!"
      },
      {
        "icon": "👩",
        "speaker": "Hiba",
        "text": "You are welcome."
      }
    ],
    "grammar": [
      {
        "title": "Instructions (imperative)",
        "ar": "الأمر: نبدأ الجملة بالفعل مباشرة",
        "lines": [
          "Go straight ahead. Turn left. Take the first turning. Cross the road.",
          "• Go down the road.",
          "• Turn right at the traffic lights."
        ]
      },
      {
        "title": "can for requests",
        "ar": "can للطلب المؤدّب",
        "lines": [
          "Excuse me, can you show me the way to…, please?",
          "• Can you show me the way to the bank, please?"
        ]
      },
      {
        "title": "first, second, third",
        "ar": "الأعداد الترتيبية",
        "lines": [
          "1 → first · 2 → second · 3 → third",
          "• Take the second turning on the left."
        ]
      }
    ]
  },
  {
    "num": 5,
    "icon": "🏖️",
    "title": "Holidays",
    "ar": "العطل · العطل والسفر",
    "seqMeta": "Sequence 3 · Term 3 · Holidays & Travelling",
    "words": [
      {
        "icon": "🏖️",
        "w": "beach",
        "ar": "شاطئ"
      },
      {
        "icon": "🏝️",
        "w": "island",
        "ar": "جزيرة"
      },
      {
        "icon": "⛰️",
        "w": "mountain",
        "ar": "جبل"
      },
      {
        "icon": "🌴",
        "w": "oasis",
        "ar": "واحة"
      },
      {
        "icon": "🌊",
        "w": "seaside",
        "ar": "ساحل البحر"
      },
      {
        "icon": "🐪",
        "w": "camel",
        "ar": "جمل"
      },
      {
        "icon": "⛺",
        "w": "camping",
        "ar": "تخييم"
      },
      {
        "icon": "🌅",
        "w": "sunset",
        "ar": "غروب الشمس"
      },
      {
        "icon": "🏨",
        "w": "hotel",
        "ar": "فندق"
      },
      {
        "icon": "❄️",
        "w": "winter",
        "ar": "الشتاء"
      },
      {
        "icon": "🏜️",
        "w": "desert",
        "ar": "صحراء"
      },
      {
        "icon": "🌸",
        "w": "spring",
        "ar": "الربيع"
      },
      {
        "icon": "🌲",
        "w": "forest",
        "ar": "غابة"
      },
      {
        "icon": "☀️",
        "w": "summer",
        "ar": "الصيف"
      },
      {
        "icon": "🌾",
        "w": "countryside",
        "ar": "الريف"
      },
      {
        "icon": "🍂",
        "w": "autumn",
        "ar": "الخريف"
      }
    ],
    "subGroupTitle": "Weather",
    "subWords": [
      {
        "icon": "🥵",
        "w": "hot",
        "ar": "حار"
      },
      {
        "icon": "🥶",
        "w": "cold",
        "ar": "بارد"
      },
      {
        "icon": "🌤️",
        "w": "warm",
        "ar": "دافئ"
      },
      {
        "icon": "🍃",
        "w": "fresh",
        "ar": "منعش"
      },
      {
        "icon": "🌬️",
        "w": "windy",
        "ar": "عاصف"
      },
      {
        "icon": "🌧️",
        "w": "rainy",
        "ar": "ممطر"
      }
    ],
    "keySentences": [
      {
        "en": "Where are you going for the spring holidays?",
        "ar": "إلى أين أنت ذاهب في عطلة الربيع؟"
      },
      {
        "en": "We are going to Oran for the holidays.",
        "ar": "نحن ذاهبون إلى وهران للعطلة."
      },
      {
        "en": "Are you going to the beach?",
        "ar": "هل أنت ذاهب إلى الشاطئ؟"
      },
      {
        "en": "Yes, I am. / No, I'm not.",
        "ar": "نعم / لا"
      },
      {
        "en": "It is summer. The weather is hot.",
        "ar": "إنه الصيف. الطقس حار."
      },
      {
        "en": "I am swimming and taking photos.",
        "ar": "أنا أسبح وألتقط الصور."
      },
      {
        "en": "Cool! Great!",
        "ar": "رائع!"
      }
    ],
    "dialogue": [
      {
        "icon": "👦",
        "speaker": "Samir",
        "text": "Where are you going for the winter holidays, Rahaf?"
      },
      {
        "icon": "👧",
        "speaker": "Rahaf",
        "text": "I am going to Tikjda with my cousins."
      },
      {
        "icon": "👦",
        "speaker": "Samir",
        "text": "Are you going by car?"
      },
      {
        "icon": "👧",
        "speaker": "Rahaf",
        "text": "No, I'm not. We are going by bus."
      },
      {
        "icon": "👦",
        "speaker": "Samir",
        "text": "What are you going to do there?"
      },
      {
        "icon": "👧",
        "speaker": "Rahaf",
        "text": "We are skiing and making snowmen!"
      },
      {
        "icon": "👦",
        "speaker": "Samir",
        "text": "Cool!"
      }
    ],
    "grammar": [
      {
        "title": "Present continuous",
        "ar": "المضارع المستمر: am / is / are + فعل + ing",
        "lines": [
          "I am going. She is swimming. We are travelling.",
          "• I'm going to Bejaia.",
          "• She's taking photos.",
          "• We're staying in a hotel."
        ]
      },
      {
        "title": "Where are you going?",
        "ar": "السؤال عن الوجهة",
        "lines": [
          "Where are you going for the summer holidays?",
          "• I am going to the seaside."
        ]
      },
      {
        "title": "Seasons and weather",
        "ar": "الفصول والطقس",
        "lines": [
          "It is winter. The weather is cold.",
          "• In summer, it is hot.",
          "• In autumn, it is windy."
        ]
      }
    ]
  },
  {
    "num": 6,
    "icon": "✈️",
    "title": "Travelling",
    "ar": "السفر · العطل والسفر",
    "seqMeta": "Sequence 3 · Term 3 · Holidays & Travelling",
    "words": [
      {
        "icon": "🚗",
        "w": "car",
        "ar": "سيارة"
      },
      {
        "icon": "🚶",
        "w": "on foot",
        "ar": "مشياً"
      },
      {
        "icon": "✈️",
        "w": "plane",
        "ar": "طائرة"
      },
      {
        "icon": "🧳",
        "w": "luggage",
        "ar": "أمتعة"
      },
      {
        "icon": "🚲",
        "w": "bike",
        "ar": "دراجة"
      },
      {
        "icon": "🎫",
        "w": "ticket",
        "ar": "تذكرة"
      },
      {
        "icon": "⛵",
        "w": "boat",
        "ar": "قارب"
      },
      {
        "icon": "🛂",
        "w": "passport",
        "ar": "جواز سفر"
      },
      {
        "icon": "🚆",
        "w": "train",
        "ar": "قطار"
      },
      {
        "icon": "🗺️",
        "w": "journey",
        "ar": "رحلة"
      },
      {
        "icon": "🚇",
        "w": "metro",
        "ar": "ميترو"
      },
      {
        "icon": "🧭",
        "w": "destination",
        "ar": "وجهة"
      },
      {
        "icon": "🚌",
        "w": "bus",
        "ar": "حافلة"
      },
      {
        "icon": "🏛️",
        "w": "monument",
        "ar": "معلم أثري"
      },
      {
        "icon": "🚕",
        "w": "taxi",
        "ar": "سيارة أجرة"
      },
      {
        "icon": "📸",
        "w": "souvenir",
        "ar": "تذكار"
      }
    ],
    "subGroupTitle": "Countries",
    "subWords": [
      {
        "icon": "🇩🇿",
        "w": "Algeria",
        "ar": "الجزائر"
      },
      {
        "icon": "🇪🇬",
        "w": "Egypt",
        "ar": "مصر"
      },
      {
        "icon": "🇮🇳",
        "w": "India",
        "ar": "الهند"
      },
      {
        "icon": "🇮🇹",
        "w": "Italy",
        "ar": "إيطاليا"
      },
      {
        "icon": "🇯🇵",
        "w": "Japan",
        "ar": "اليابان"
      },
      {
        "icon": "🇹🇳",
        "w": "Tunisia",
        "ar": "تونس"
      },
      {
        "icon": "🇵🇸",
        "w": "Palestine",
        "ar": "فلسطين"
      },
      {
        "icon": "🇬🇧",
        "w": "Britain",
        "ar": "بريطانيا"
      }
    ],
    "keySentences": [
      {
        "en": "How do you like travelling?",
        "ar": "كيف تحبّ أن تسافر؟"
      },
      {
        "en": "I prefer travelling by train.",
        "ar": "أفضّل السفر بالقطار."
      },
      {
        "en": "Do you like travelling by car?",
        "ar": "هل تحبّ السفر بالسيارة؟"
      },
      {
        "en": "No, I don't. I prefer travelling by plane.",
        "ar": "لا، أفضّل السفر بالطائرة."
      },
      {
        "en": "Where do you want to travel?",
        "ar": "إلى أين تريد أن تسافر؟"
      },
      {
        "en": "I want to travel to Egypt.",
        "ar": "أريد السفر إلى مصر."
      },
      {
        "en": "What places do you want to visit?",
        "ar": "ما الأماكن التي تريد زيارتها؟"
      },
      {
        "en": "I want to see the Pyramids.",
        "ar": "أريد أن أرى الأهرامات."
      },
      {
        "en": "Oh! Really!",
        "ar": "حقاً!"
      }
    ],
    "dialogue": [
      {
        "icon": "👦",
        "speaker": "Ahmed",
        "text": "Do you like travelling by car, Lina?"
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "No, I don't. I prefer travelling by boat."
      },
      {
        "icon": "👦",
        "speaker": "Ahmed",
        "text": "Where do you want to travel?"
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "I want to travel to Indonesia."
      },
      {
        "icon": "👦",
        "speaker": "Ahmed",
        "text": "What places do you want to visit?"
      },
      {
        "icon": "👧",
        "speaker": "Lina",
        "text": "I want to visit Bali Island."
      },
      {
        "icon": "👦",
        "speaker": "Ahmed",
        "text": "Oh! Really! That is wonderful."
      }
    ],
    "grammar": [
      {
        "title": "by / on",
        "ar": "by مع وسائل النقل · on foot مشياً",
        "lines": [
          "by car · by plane · by train · on foot",
          "• I go to school on foot.",
          "• We travel by bus."
        ]
      },
      {
        "title": "like / prefer + travelling",
        "ar": "نضيف ing بعد like و prefer",
        "lines": [
          "I like travelling by train. She prefers travelling by plane.",
          "• Do you like travelling by boat? Yes, I do."
        ]
      },
      {
        "title": "want to + verb",
        "ar": "أريد أن…",
        "lines": [
          "I want to visit… · I want to see…",
          "• I want to travel to Japan.",
          "• I want to see Mount Fuji."
        ]
      }
    ]
  }
];

export const PRACTICE_5AP: WorkbookPractice5AP[] = [
  {
    "lessonNum": 1,
    "title": "Jobs & Occupations",
    "ar": "المهن والوظائف · المهن والهوايات",
    "reading": {
      "title": "Karim the Baker",
      "text": "Karim is Sara's uncle. He is a baker. He works in a bakery. He makes bread and delicious cakes. He wears a white hat. Karim is friendly and hardworking. Everyone loves his tasty bread.",
      "trueFalse": [
        {
          "statement": "Karim is Sara's father.",
          "answer": false
        },
        {
          "statement": "Karim works in a bakery.",
          "answer": true
        },
        {
          "statement": "He wears a black hat.",
          "answer": false
        },
        {
          "statement": "Karim is hardworking.",
          "answer": true
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "mechanic",
        "garage",
        "teaches",
        "hospital",
        "tailor"
      ],
      "items": [
        {
          "sentence": "A .................... repairs cars.",
          "answer": "mechanic"
        },
        {
          "sentence": "He works in a .....................",
          "answer": "garage"
        },
        {
          "sentence": "My mother is a teacher. She .................... English.",
          "answer": "teaches"
        },
        {
          "sentence": "The nurse works in a .....................",
          "answer": "hospital"
        },
        {
          "sentence": "A .................... makes clothes.",
          "answer": "tailor"
        }
      ]
    },
    "choose": [
      {
        "prompt": "She is .......... engineer.",
        "options": [
          "a",
          "an"
        ],
        "answer": "an"
      },
      {
        "prompt": "He is .......... farmer.",
        "options": [
          "a",
          "an"
        ],
        "answer": "a"
      },
      {
        "prompt": "I .......... a dentist.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "am"
      },
      {
        "prompt": "They .......... doctors.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "are"
      },
      {
        "prompt": ".......... is your job?",
        "options": [
          "What",
          "Where",
          "Who"
        ],
        "answer": "What"
      },
      {
        "prompt": "Is he a pilot? Yes, he ...........",
        "options": [
          "is",
          "isn't",
          "are"
        ],
        "answer": "is"
      },
      {
        "prompt": "My father works .......... a garage.",
        "options": [
          "in",
          "on"
        ],
        "answer": "in"
      }
    ],
    "match": [
      {
        "left": "mechanic",
        "right": "garage"
      },
      {
        "left": "teacher",
        "right": "school"
      },
      {
        "left": "farmer",
        "right": "farm"
      },
      {
        "left": "doctor",
        "right": "hospital"
      },
      {
        "left": "journalist",
        "right": "TV station"
      },
      {
        "left": "baker",
        "right": "bakery"
      }
    ]
  },
  {
    "lessonNum": 2,
    "title": "Hobbies",
    "ar": "الهوايات · المهن والهوايات",
    "reading": {
      "title": "Nadia's Free Time",
      "text": "Hello, I am Nadia. I am ten years old. I am active and creative. In my free time, I love painting flowers. On Fridays, I enjoy riding my bike in the park with my brother. I don't like fishing because it is boring for me.",
      "trueFalse": [
        {
          "statement": "Nadia is nine years old.",
          "answer": false
        },
        {
          "statement": "Nadia loves painting.",
          "answer": true
        },
        {
          "statement": "She rides her bike on Fridays.",
          "answer": true
        },
        {
          "statement": "Nadia likes fishing.",
          "answer": false
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "swimming",
        "chess",
        "Saturdays",
        "reading",
        "favourite"
      ],
      "items": [
        {
          "sentence": "I love .................... in the sea.",
          "answer": "swimming"
        },
        {
          "sentence": "Ahmed enjoys playing .....................",
          "answer": "chess"
        },
        {
          "sentence": "I play football on .....................",
          "answer": "Saturdays"
        },
        {
          "sentence": "My grandpa loves .................... books.",
          "answer": "reading"
        },
        {
          "sentence": "What is your .................... hobby?",
          "answer": "favourite"
        }
      ]
    },
    "choose": [
      {
        "prompt": "I like .......... football.",
        "options": [
          "play",
          "playing",
          "plays"
        ],
        "answer": "playing"
      },
      {
        "prompt": "She .......... painting.",
        "options": [
          "love",
          "loves",
          "loving"
        ],
        "answer": "loves"
      },
      {
        "prompt": "Do you like reading? Yes, I ...........",
        "options": [
          "do",
          "am",
          "does"
        ],
        "answer": "do"
      },
      {
        "prompt": "Do you like fishing? No, I ...........",
        "options": [
          "don't",
          "doesn't",
          "am not"
        ],
        "answer": "don't"
      },
      {
        "prompt": "I play tennis .......... Monday.",
        "options": [
          "on",
          "in",
          "at"
        ],
        "answer": "on"
      },
      {
        "prompt": "I watch TV .......... night.",
        "options": [
          "on",
          "at",
          "in"
        ],
        "answer": "at"
      },
      {
        "prompt": "They .......... riding horses.",
        "options": [
          "enjoy",
          "enjoys"
        ],
        "answer": "enjoy"
      }
    ],
    "match": [
      {
        "left": "swimming",
        "right": "🏊"
      },
      {
        "left": "reading",
        "right": "📚"
      },
      {
        "left": "taking photos",
        "right": "📷"
      },
      {
        "left": "fishing",
        "right": "🎣"
      },
      {
        "left": "knitting",
        "right": "🧶"
      },
      {
        "left": "riding a bike",
        "right": "🚲"
      }
    ]
  },
  {
    "lessonNum": 3,
    "title": "My Town: Amenities",
    "ar": "المدينة والمرافق · المدينة، الاتجاهات والإشارات",
    "reading": {
      "title": "My Beautiful Hometown",
      "text": "Hello, my name is Adam. I live in Médéa. It is in the north of Algeria. In my town, there are schools, a hospital, a post office and a big park. My house is next to a small café. The library is between the bank and the mosque.",
      "trueFalse": [
        {
          "statement": "Adam lives in Oran.",
          "answer": false
        },
        {
          "statement": "There is a post office in his town.",
          "answer": true
        },
        {
          "statement": "His house is next to a café.",
          "answer": true
        },
        {
          "statement": "The library is next to the school.",
          "answer": false
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "Is there",
        "There is",
        "next to",
        "between",
        "opposite"
      ],
      "items": [
        {
          "sentence": ".................... a bakery nearby?",
          "answer": "Is there"
        },
        {
          "sentence": ".................... a big park in my town.",
          "answer": "There is"
        },
        {
          "sentence": "My house is .................... the bakery. (بجانب)",
          "answer": "next to"
        },
        {
          "sentence": "The bank is .................... the café and the school. (بين)",
          "answer": "between"
        },
        {
          "sentence": "The hotel is .................... the mosque. (مقابل)",
          "answer": "opposite"
        }
      ]
    },
    "choose": [
      {
        "prompt": ".......... there a hospital in your town?",
        "options": [
          "Is",
          "Are"
        ],
        "answer": "Is"
      },
      {
        "prompt": ".......... there many shops?",
        "options": [
          "Is",
          "Are"
        ],
        "answer": "Are"
      },
      {
        "prompt": "Is there a café? Yes, there ...........",
        "options": [
          "is",
          "are"
        ],
        "answer": "is"
      },
      {
        "prompt": "Are there parks? No, there ...........",
        "options": [
          "isn't",
          "aren't"
        ],
        "answer": "aren't"
      },
      {
        "prompt": ".......... is the post office? It is next to the bank.",
        "options": [
          "Where",
          "What"
        ],
        "answer": "Where"
      },
      {
        "prompt": "I buy bread at the ...........",
        "options": [
          "baker's",
          "butcher's"
        ],
        "answer": "baker's"
      },
      {
        "prompt": "I buy meat at the ...........",
        "options": [
          "baker's",
          "butcher's"
        ],
        "answer": "butcher's"
      }
    ],
    "match": [
      {
        "left": "library",
        "right": "read books"
      },
      {
        "left": "post office",
        "right": "send letters"
      },
      {
        "left": "petrol station",
        "right": "buy petrol"
      },
      {
        "left": "hospital",
        "right": "see a doctor"
      },
      {
        "left": "park",
        "right": "play"
      },
      {
        "left": "grocer's",
        "right": "buy fruit"
      }
    ]
  },
  {
    "lessonNum": 4,
    "title": "Directions & Signs",
    "ar": "الاتجاهات والإشارات · المدينة، الاتجاهات والإشارات",
    "reading": {
      "title": "The Way to the Post Office",
      "text": "Passer-by: Excuse me, can you show me the way to the post office, please? Hiba: Yes, of course. Go straight ahead. Take the second turning on the left. Cross at the pedestrian crossing. The post office is on the right, opposite the bank. Passer-by: Thank you very much! Hiba: You are welcome.",
      "trueFalse": [
        {
          "statement": "The passer-by wants to go to the bank.",
          "answer": false
        },
        {
          "statement": "He takes the second turning on the left.",
          "answer": true
        },
        {
          "statement": "The post office is opposite the bank.",
          "answer": true
        },
        {
          "statement": "He crosses at the traffic lights.",
          "answer": false
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "show",
        "straight",
        "left",
        "Cross",
        "corner"
      ],
      "items": [
        {
          "sentence": "Can you .................... me the way to the park, please?",
          "answer": "show"
        },
        {
          "sentence": "Go .................... ahead.",
          "answer": "straight"
        },
        {
          "sentence": "Turn ..................... ⬅️",
          "answer": "left"
        },
        {
          "sentence": ".................... the road at the traffic lights.",
          "answer": "Cross"
        },
        {
          "sentence": "The bank is at the .................... of the street.",
          "answer": "corner"
        }
      ]
    },
    "choose": [
      {
        "prompt": "Excuse me, .......... you show me the way to the museum?",
        "options": [
          "can",
          "are"
        ],
        "answer": "can"
      },
      {
        "prompt": "Take the .......... turning on the right. (1)",
        "options": [
          "first",
          "one"
        ],
        "answer": "first"
      },
      {
        "prompt": "Turn ........... ➡️",
        "options": [
          "left",
          "right"
        ],
        "answer": "right"
      },
      {
        "prompt": ".......... straight ahead.",
        "options": [
          "Go",
          "Goes"
        ],
        "answer": "Go"
      },
      {
        "prompt": "🚦 = ..........",
        "options": [
          "traffic lights",
          "bridge"
        ],
        "answer": "traffic lights"
      },
      {
        "prompt": "🚸 = ..........",
        "options": [
          "pedestrian crossing",
          "subway"
        ],
        "answer": "pedestrian crossing"
      },
      {
        "prompt": "Thank you! You are ...........",
        "options": [
          "welcome",
          "sorry"
        ],
        "answer": "welcome"
      }
    ],
    "match": [
      {
        "left": "⬆️",
        "right": "go straight ahead"
      },
      {
        "left": "⬅️",
        "right": "turn left"
      },
      {
        "left": "➡️",
        "right": "turn right"
      },
      {
        "left": "🚦",
        "right": "traffic lights"
      },
      {
        "left": "🌉",
        "right": "bridge"
      },
      {
        "left": "🚸",
        "right": "pedestrian crossing"
      }
    ]
  },
  {
    "lessonNum": 5,
    "title": "Holidays",
    "ar": "العطل · العطل والسفر",
    "reading": {
      "title": "My Trip to Bejaia",
      "text": "It is summer and the weather is hot. My family and I are going to Bejaia for the holidays. It is in the east of Algeria. We are travelling by car. We are staying in a hotel near the beach. I am swimming every day and my sister is taking photos.",
      "trueFalse": [
        {
          "statement": "It is winter.",
          "answer": false
        },
        {
          "statement": "They are going to Bejaia.",
          "answer": true
        },
        {
          "statement": "Bejaia is in the west of Algeria.",
          "answer": false
        },
        {
          "statement": "They are staying in a hotel.",
          "answer": true
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "winter",
        "going",
        "beach",
        "desert",
        "autumn"
      ],
      "items": [
        {
          "sentence": "It is cold and snowy. It is .....................",
          "answer": "winter"
        },
        {
          "sentence": "We are .................... to Tikjda.",
          "answer": "going"
        },
        {
          "sentence": "I swim at the .....................",
          "answer": "beach"
        },
        {
          "sentence": "Taghit is in the .....................",
          "answer": "desert"
        },
        {
          "sentence": "Leaves fall in .....................",
          "answer": "autumn"
        }
      ]
    },
    "choose": [
      {
        "prompt": "We .......... going to Oran.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "are"
      },
      {
        "prompt": "I .......... swimming in the sea.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "am"
      },
      {
        "prompt": "She .......... taking photos.",
        "options": [
          "are",
          "is"
        ],
        "answer": "is"
      },
      {
        "prompt": "Where .......... you going for the summer holidays?",
        "options": [
          "are",
          "is"
        ],
        "answer": "are"
      },
      {
        "prompt": "Are you going to the beach? Yes, I ...........",
        "options": [
          "am",
          "is",
          "do"
        ],
        "answer": "am"
      },
      {
        "prompt": "We're = ..........",
        "options": [
          "We are",
          "We were"
        ],
        "answer": "We are"
      },
      {
        "prompt": "It is very hot. It is ...........",
        "options": [
          "summer",
          "winter"
        ],
        "answer": "summer"
      }
    ],
    "match": [
      {
        "left": "winter",
        "right": "❄️ cold"
      },
      {
        "left": "summer",
        "right": "☀️ hot"
      },
      {
        "left": "spring",
        "right": "🌸 warm"
      },
      {
        "left": "autumn",
        "right": "🍂 windy"
      },
      {
        "left": "desert",
        "right": "🐪 sand"
      },
      {
        "left": "mountain",
        "right": "⛷️ snow"
      }
    ]
  },
  {
    "lessonNum": 6,
    "title": "Travelling",
    "ar": "السفر · العطل والسفر",
    "reading": {
      "title": "A New Journey",
      "text": "Hello, I am Lina. I am from Algeria. I am on a journey to Egypt with my family. We are staying in a hotel in Cairo. My father is checking our tickets and passports. We want to travel to Luxor tonight by train. I love travelling by plane, but my brother prefers travelling by boat.",
      "trueFalse": [
        {
          "statement": "Lina is in Egypt.",
          "answer": true
        },
        {
          "statement": "They are staying in a hotel in Luxor.",
          "answer": false
        },
        {
          "statement": "Her father is checking the tickets.",
          "answer": true
        },
        {
          "statement": "Her brother prefers travelling by car.",
          "answer": false
        }
      ]
    },
    "fillGaps": {
      "wordBox": [
        "by",
        "on",
        "luggage",
        "prefer",
        "tickets"
      ],
      "items": [
        {
          "sentence": "I travel .................... train.",
          "answer": "by"
        },
        {
          "sentence": "I go to school .................... foot.",
          "answer": "on"
        },
        {
          "sentence": "Mum is preparing our .....................",
          "answer": "luggage"
        },
        {
          "sentence": "I don't like buses. I .................... travelling by metro.",
          "answer": "prefer"
        },
        {
          "sentence": "We need .................... to take the train.",
          "answer": "tickets"
        }
      ]
    },
    "choose": [
      {
        "prompt": "How do you like ..........?",
        "options": [
          "travelling",
          "travel"
        ],
        "answer": "travelling"
      },
      {
        "prompt": "I prefer travelling .......... plane.",
        "options": [
          "by",
          "on"
        ],
        "answer": "by"
      },
      {
        "prompt": "I go to school .......... foot.",
        "options": [
          "by",
          "on"
        ],
        "answer": "on"
      },
      {
        "prompt": "Do you like travelling by car? No, I ...........",
        "options": [
          "don't",
          "am not"
        ],
        "answer": "don't"
      },
      {
        "prompt": "She .......... travelling by boat.",
        "options": [
          "love",
          "loves"
        ],
        "answer": "loves"
      },
      {
        "prompt": "🚆 = ..........",
        "options": [
          "train",
          "metro"
        ],
        "answer": "train"
      },
      {
        "prompt": "🛂 = ..........",
        "options": [
          "passport",
          "ticket"
        ],
        "answer": "passport"
      }
    ],
    "match": [
      {
        "left": "the Pyramids",
        "right": "Egypt"
      },
      {
        "left": "the Taj Mahal",
        "right": "India"
      },
      {
        "left": "the Pisa Tower",
        "right": "Italy"
      },
      {
        "left": "Sidi M'cid Bridge",
        "right": "Algeria"
      },
      {
        "left": "Mount Fuji",
        "right": "Japan"
      },
      {
        "left": "Big Ben",
        "right": "Britain"
      }
    ]
  }
];

export const PRONUNCIATION_GROUPS_5AP: WorkbookPronunGroup5AP[] = [
  {
    "id": "zh-dz",
    "title": "/ʒ/ vs /dʒ/ · Jobs",
    "ar": "أصوات /ʒ/ و /dʒ/",
    "leftSymbol": "/ʒ/",
    "rightSymbol": "/dʒ/",
    "leftDescEn": "A soft buzzing sound, like the French “j” in “jour”.",
    "rightDescEn": "A strong sound, like ج in Arabic “جمل”.",
    "leftDescAr": "صوت ناعم مثل j الفرنسية",
    "rightDescAr": "صوت قوي مثل الجيم",
    "leftWords": [
      "garage",
      "television",
      "usually",
      "treasure",
      "measure",
      "Asia",
      "gendarme",
      "Indonesia"
    ],
    "rightWords": [
      "job",
      "jacket",
      "journalist",
      "engineer",
      "Japan",
      "Egypt",
      "magic",
      "orange",
      "juice",
      "luggage"
    ],
    "tongueTwister": "A journalist in a jacket is watching television in the garage.",
    "minimalPairs": [],
    "classifyWords": [
      "treasure",
      "juice",
      "Egypt",
      "usually",
      "Indonesia",
      "Japan",
      "luggage",
      "job",
      "garage",
      "measure"
    ],
    "classifyLeft": [
      "treasure",
      "usually",
      "Indonesia",
      "garage",
      "measure"
    ],
    "classifyRight": [
      "juice",
      "Egypt",
      "Japan",
      "luggage",
      "job"
    ]
  },
  {
    "id": "ng-n",
    "title": "/ŋ/ vs /n/ · Hobbies",
    "ar": "أصوات /ŋ/ و /n/",
    "leftSymbol": "/ŋ/",
    "rightSymbol": "/n/",
    "leftDescEn": "The back of your tongue goes up. The air goes out of your nose. Do not say “g” at the end!",
    "rightDescEn": "The tip of your tongue touches behind your top teeth.",
    "leftDescAr": "الهواء يخرج من الأنف، لا ننطق g في النهاية",
    "rightDescAr": "طرف اللسان خلف الأسنان العليا",
    "leftWords": [
      "sing",
      "king",
      "wing",
      "rang",
      "bang",
      "thing",
      "song",
      "long",
      "playing",
      "morning"
    ],
    "rightWords": [
      "sin",
      "kin",
      "win",
      "ran",
      "ban",
      "thin",
      "sun",
      "ten"
    ],
    "tongueTwister": "The king is singing a long song every morning.",
    "minimalPairs": [
      {
        "left": "sing",
        "right": "sin"
      },
      {
        "left": "king",
        "right": "kin"
      },
      {
        "left": "wing",
        "right": "win"
      },
      {
        "left": "rang",
        "right": "ran"
      },
      {
        "left": "bang",
        "right": "ban"
      },
      {
        "left": "thing",
        "right": "thin"
      }
    ],
    "classifyWords": [
      "wing",
      "sun",
      "kin",
      "king",
      "song",
      "ban",
      "sin",
      "ten",
      "thing",
      "playing"
    ],
    "classifyLeft": [
      "wing",
      "king",
      "song",
      "thing",
      "playing"
    ],
    "classifyRight": [
      "sun",
      "kin",
      "ban",
      "sin",
      "ten"
    ]
  },
  {
    "id": "j-w",
    "title": "/j/ vs /w/ · My Town",
    "ar": "أصوات /j/ و /w/",
    "leftSymbol": "/j/",
    "rightSymbol": "/w/",
    "leftDescEn": "Smile! Like ي in Arabic “يد”.",
    "rightDescEn": "Round your lips! Like و in Arabic “ولد”.",
    "leftDescAr": "ابتسم! مثل حرف الياء",
    "rightDescAr": "دوّر شفتيك! مثل حرف الواو",
    "leftWords": [
      "yes",
      "yellow",
      "young",
      "you",
      "yoghurt",
      "year",
      "uniform",
      "yo-yo"
    ],
    "rightWords": [
      "what",
      "when",
      "water",
      "window",
      "woman",
      "west",
      "where",
      "one"
    ],
    "tongueTwister": "Yes, the young woman wants yellow yoghurt and water.",
    "minimalPairs": [],
    "classifyWords": [
      "water",
      "young",
      "year",
      "what",
      "yo-yo",
      "window",
      "woman",
      "uniform",
      "where",
      "you"
    ],
    "classifyLeft": [
      "young",
      "year",
      "yo-yo",
      "uniform",
      "you"
    ],
    "classifyRight": [
      "water",
      "what",
      "window",
      "woman",
      "where"
    ]
  }
];

export const INTONATION_EXAMPLES_5AP: Array<{ sentence: string; mark: string; why: string }> = [
  {
    "sentence": "What is your job?",
    "mark": "↘",
    "why": "Wh- question: your voice goes down. / سؤال بـ Wh: الصوت ينخفض"
  },
  {
    "sentence": "Is she a doctor?",
    "mark": "↗",
    "why": "Yes / No question: your voice goes up. / سؤال بنعم أو لا: الصوت يرتفع"
  },
  {
    "sentence": "Do you like swimming?",
    "mark": "↗",
    "why": "Yes / No question: up!"
  },
  {
    "sentence": "Where is the post office?",
    "mark": "↘",
    "why": "Wh- question: down."
  },
  {
    "sentence": "What a beautiful park!",
    "mark": "!",
    "why": "Exclamation: strong and happy! / التعجّب: بقوة وفرح"
  },
  {
    "sentence": "Fantastic!",
    "mark": "!",
    "why": "Exclamation"
  },
  {
    "sentence": "Go straight ahead.",
    "mark": "↘",
    "why": "Instruction: clear and calm. / الأمر: واضح وهادئ"
  },
  {
    "sentence": "Are you going to the beach?",
    "mark": "↗",
    "why": "Yes / No question: up!"
  },
  {
    "sentence": "Oh! Really!",
    "mark": "!",
    "why": "Exclamation"
  }
];

export const INTONATION_QUIZ_5AP: Array<{ sentence: string; answer: string }> = [
  {
    "sentence": "What is his job?",
    "answer": "↘"
  },
  {
    "sentence": "Is there a café nearby?",
    "answer": "↗"
  },
  {
    "sentence": "Where are you going?",
    "answer": "↘"
  },
  {
    "sentence": "Do you like painting?",
    "answer": "↗"
  },
  {
    "sentence": "Turn left.",
    "answer": "↘"
  }
];

export const RIDDLES_5AP: Array<{ clue: string; options: string[]; answer: string }> = [
  {
    "clue": "I fix cars. I work in a garage.",
    "options": [
      "baker",
      "pilot",
      "mechanic"
    ],
    "answer": "mechanic"
  },
  {
    "clue": "I teach pupils. I work at school.",
    "options": [
      "nurse",
      "farmer",
      "teacher"
    ],
    "answer": "teacher"
  },
  {
    "clue": "I make bread and cakes.",
    "options": [
      "baker",
      "tailor",
      "dentist"
    ],
    "answer": "baker"
  },
  {
    "clue": "I fly planes.",
    "options": [
      "driver",
      "pilot",
      "barber"
    ],
    "answer": "pilot"
  },
  {
    "clue": "I make clothes with a sewing machine.",
    "options": [
      "potter",
      "tailor",
      "builder"
    ],
    "answer": "tailor"
  },
  {
    "clue": "I report news at a TV station.",
    "options": [
      "chef",
      "gardener",
      "journalist"
    ],
    "answer": "journalist"
  },
  {
    "clue": "I take care of plants and flowers.",
    "options": [
      "surgeon",
      "policeman",
      "gardener"
    ],
    "answer": "gardener"
  },
  {
    "clue": "I cut hair.",
    "options": [
      "barber",
      "painter",
      "fireman"
    ],
    "answer": "barber"
  },
  {
    "clue": "I take care of your teeth.",
    "options": [
      "musician",
      "engineer",
      "dentist"
    ],
    "answer": "dentist"
  },
  {
    "clue": "You read and borrow books here.",
    "options": [
      "stadium",
      "bank",
      "library"
    ],
    "answer": "library"
  },
  {
    "clue": "You send letters here.",
    "options": [
      "museum",
      "post office",
      "mosque"
    ],
    "answer": "post office"
  },
  {
    "clue": "You buy meat here.",
    "options": [
      "hotel",
      "the butcher's",
      "the florist's"
    ],
    "answer": "the butcher's"
  },
  {
    "clue": "You see old things and history here.",
    "options": [
      "petrol station",
      "café",
      "museum"
    ],
    "answer": "museum"
  },
  {
    "clue": "It flies in the sky.",
    "options": [
      "train",
      "boat",
      "plane"
    ],
    "answer": "plane"
  },
  {
    "clue": "It goes on water.",
    "options": [
      "metro",
      "bus",
      "boat"
    ],
    "answer": "boat"
  },
  {
    "clue": "It is cold and snowy.",
    "options": [
      "summer",
      "spring",
      "winter"
    ],
    "answer": "winter"
  },
  {
    "clue": "You sleep here on holidays.",
    "options": [
      "school",
      "garage",
      "hotel"
    ],
    "answer": "hotel"
  },
  {
    "clue": "You need it to travel to another country.",
    "options": [
      "bike",
      "passport",
      "luggage"
    ],
    "answer": "passport"
  }
];

export const ODD_ONE_OUT_5AP: Array<{ words: string[]; answer: string; reason: string }> = [
  {
    "words": [
      "doctor",
      "surgeon",
      "nurse",
      "banana"
    ],
    "answer": "banana",
    "reason": "others: Jobs"
  },
  {
    "words": [
      "swimming",
      "hospital",
      "reading",
      "painting"
    ],
    "answer": "hospital",
    "reason": "others: Hobbies"
  },
  {
    "words": [
      "Friday",
      "summer",
      "Monday",
      "Sunday"
    ],
    "answer": "summer",
    "reason": "others: Days"
  },
  {
    "words": [
      "café",
      "plane",
      "museum",
      "bank"
    ],
    "answer": "plane",
    "reason": "others: Places in town"
  },
  {
    "words": [
      "bus",
      "train",
      "beach",
      "car"
    ],
    "answer": "beach",
    "reason": "others: Transport"
  },
  {
    "words": [
      "autumn",
      "camel",
      "spring",
      "winter"
    ],
    "answer": "camel",
    "reason": "others: Seasons"
  },
  {
    "words": [
      "next to",
      "opposite",
      "swimming",
      "between"
    ],
    "answer": "swimming",
    "reason": "others: Prepositions"
  },
  {
    "words": [
      "knitting",
      "farm",
      "school",
      "garage"
    ],
    "answer": "knitting",
    "reason": "others: Workplaces"
  },
  {
    "words": [
      "mountain",
      "beach",
      "desert",
      "teacher"
    ],
    "answer": "teacher",
    "reason": "others: Holiday places"
  },
  {
    "words": [
      "go straight",
      "turn left",
      "turn right",
      "take photos"
    ],
    "answer": "take photos",
    "reason": "others: Directions"
  }
];

export const WORD_SCRAMBLES_5AP: Array<{ icon: string; letters: string[]; answer: string }> = [
  {
    "icon": "🍽️",
    "letters": [
      "r",
      "s",
      "a",
      "a",
      "n",
      "t",
      "r",
      "t",
      "e",
      "u"
    ],
    "answer": "restaurant"
  },
  {
    "icon": "👩‍⚕️",
    "letters": [
      "e",
      "s",
      "r",
      "u",
      "n"
    ],
    "answer": "nurse"
  },
  {
    "icon": "🏫",
    "letters": [
      "l",
      "s",
      "c",
      "o",
      "h",
      "o"
    ],
    "answer": "school"
  },
  {
    "icon": "📚",
    "letters": [
      "e",
      "g",
      "n",
      "d",
      "i",
      "a",
      "r"
    ],
    "answer": "reading"
  },
  {
    "icon": "2️⃣",
    "letters": [
      "o",
      "d",
      "a",
      "M",
      "n",
      "y"
    ],
    "answer": "Monday"
  },
  {
    "icon": "🖍️",
    "letters": [
      "i",
      "u",
      "r",
      "o",
      "n",
      "g",
      "c",
      "o",
      "l"
    ],
    "answer": "colouring"
  },
  {
    "icon": "🕌",
    "letters": [
      "e",
      "s",
      "u",
      "o",
      "m",
      "q"
    ],
    "answer": "mosque"
  },
  {
    "icon": "⬆️",
    "letters": [
      "i",
      "b",
      "n",
      "h",
      "d",
      "e"
    ],
    "answer": "behind"
  },
  {
    "icon": "🏛️",
    "letters": [
      "u",
      "s",
      "m",
      "u",
      "m",
      "e"
    ],
    "answer": "museum"
  },
  {
    "icon": "🌉",
    "letters": [
      "g",
      "d",
      "r",
      "b",
      "e",
      "i"
    ],
    "answer": "bridge"
  },
  {
    "icon": "🚶",
    "letters": [
      "i",
      "k",
      "a",
      "w",
      "e",
      "l",
      "d",
      "s"
    ],
    "answer": "sidewalk"
  },
  {
    "icon": "🙏",
    "letters": [
      "e",
      "l",
      "e",
      "a",
      "s",
      "p"
    ],
    "answer": "please"
  },
  {
    "icon": "🌸",
    "letters": [
      "r",
      "p",
      "g",
      "s",
      "n",
      "i"
    ],
    "answer": "spring"
  },
  {
    "icon": "🍃",
    "letters": [
      "s",
      "h",
      "r",
      "e",
      "f"
    ],
    "answer": "fresh"
  },
  {
    "icon": "🌴",
    "letters": [
      "i",
      "a",
      "o",
      "s",
      "s"
    ],
    "answer": "oasis"
  },
  {
    "icon": "🧳",
    "letters": [
      "e",
      "g",
      "g",
      "g",
      "u",
      "l",
      "a"
    ],
    "answer": "luggage"
  },
  {
    "icon": "✈️",
    "letters": [
      "p",
      "a",
      "n",
      "e",
      "l"
    ],
    "answer": "plane"
  },
  {
    "icon": "📸",
    "letters": [
      "o",
      "n",
      "v",
      "e",
      "i",
      "u",
      "s",
      "r"
    ],
    "answer": "souvenir"
  }
];

export const MEMORY_PAIRS_5AP: Array<{ icon: string; word: string }> = [
  {
    "icon": "👨‍🌾",
    "word": "farmer"
  },
  {
    "icon": "👩‍🏫",
    "word": "teacher"
  },
  {
    "icon": "👨‍⚕️",
    "word": "doctor"
  },
  {
    "icon": "🦷",
    "word": "dentist"
  },
  {
    "icon": "👩‍⚕️",
    "word": "nurse"
  },
  {
    "icon": "🔧",
    "word": "mechanic"
  },
  {
    "icon": "⚽",
    "word": "playing football"
  },
  {
    "icon": "🏀",
    "word": "playing basketball"
  },
  {
    "icon": "🎾",
    "word": "playing tennis"
  },
  {
    "icon": "🚲",
    "word": "riding a bike"
  },
  {
    "icon": "🎨",
    "word": "painting"
  },
  {
    "icon": "🏊",
    "word": "swimming"
  }
];

export const TOWN_MAP_GRID_5AP: string[][] = [
  [
    "🌳 park",
    "🏛️ museum",
    "║",
    "🏟️ stadium",
    "🏨 hotel"
  ],
  [
    "Park Road",
    "═══",
    "═══",
    "═══",
    "═══"
  ],
  [
    "🏫 school",
    "📚 library",
    "Main St. ║",
    "🏥 hospital",
    "🕌 mosque"
  ],
  [
    "School Road",
    "═══",
    "═══",
    "═══",
    "═══"
  ],
  [
    "🏦 bank",
    "☕ café",
    "⭐ ║",
    "🥖 baker's",
    "📮 post office"
  ]
];

export const TOWN_MAP_MISSIONS_5AP: Array<{ clue: string; answer: string }> = [
  {
    "clue": "Go straight ahead. Cross School Road. It is on your right, opposite the library.",
    "answer": "hospital"
  },
  {
    "clue": "Don't cross any road. It is on your left, next to the café.",
    "answer": "bank"
  },
  {
    "clue": "Go straight ahead. Cross School Road and Park Road. It is on your right, opposite the museum.",
    "answer": "stadium"
  },
  {
    "clue": "Go straight ahead. Cross School Road. It is on your left, between the school and Main Street.",
    "answer": "library"
  },
  {
    "clue": "Go up Main Street to the end. It is the green place on your left, next to the museum.",
    "answer": "park"
  },
  {
    "clue": "Don't cross any road. It is on your right, next to the baker's.",
    "answer": "post office"
  },
  {
    "clue": "Go straight ahead and cross School Road. It is on your right, next to the hospital.",
    "answer": "mosque"
  },
  {
    "clue": "Go straight ahead to the end of Main Street. It is on your right, next to the stadium.",
    "answer": "hotel"
  },
  {
    "clue": "Don't cross any road. It is on your left, opposite the baker's.",
    "answer": "café"
  }
];

export const SCENES_5AP: WorkbookScene5AP[] = [
  {
    "num": 1,
    "title": "At the Garage",
    "ar": "في المرآب",
    "banner": "🏚️ (garage)   🚗 (car)   👨‍🔧 (Omar)   🔧 (tools)   🧰   ☀️",
    "keyWords": [
      "mechanic",
      "garage",
      "car",
      "fix",
      "tools",
      "uniform"
    ],
    "questions": [
      {
        "q": "What is his job?",
        "options": [
          "He is a mechanic.",
          "He is a baker.",
          "He is a pilot."
        ],
        "answer": "He is a mechanic."
      },
      {
        "q": "Where does he work?",
        "options": [
          "In a garage.",
          "In a school.",
          "In a hospital."
        ],
        "answer": "In a garage."
      },
      {
        "q": "What does he do?",
        "options": [
          "He fixes cars.",
          "He makes bread.",
          "He teaches English."
        ],
        "answer": "He fixes cars."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "mechanic",
          "a",
          ".",
          "is",
          "Omar"
        ],
        "answer": "Omar is a mechanic."
      },
      {
        "tokens": [
          "He",
          "fixes",
          "in",
          "garage",
          ".",
          "a",
          "cars"
        ],
        "answer": "He fixes cars in a garage."
      }
    ],
    "modelAnswer": "This is Omar. He is a mechanic. He works in a garage. He fixes cars with his tools. He wears a blue uniform. Omar is hardworking and helpful."
  },
  {
    "num": 2,
    "title": "At the Hospital",
    "ar": "في المستشفى",
    "banner": "🏥 (hospital)   👩‍⚕️ (Sarah)   🤒 (a sick boy)   🩺   💊",
    "keyWords": [
      "doctor",
      "hospital",
      "sick",
      "help",
      "kind"
    ],
    "questions": [
      {
        "q": "What is her job?",
        "options": [
          "She is a doctor.",
          "She is a farmer.",
          "She is a chef."
        ],
        "answer": "She is a doctor."
      },
      {
        "q": "Where does she work?",
        "options": [
          "In a hospital.",
          "In a bakery.",
          "At a TV station."
        ],
        "answer": "In a hospital."
      },
      {
        "q": "What does she do?",
        "options": [
          "She helps sick people.",
          "She cuts hair.",
          "She builds houses."
        ],
        "answer": "She helps sick people."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "doctor",
          "Sarah",
          ".",
          "a",
          "is"
        ],
        "answer": "Sarah is a doctor."
      },
      {
        "tokens": [
          "a",
          "She",
          ".",
          "in",
          "works",
          "hospital"
        ],
        "answer": "She works in a hospital."
      }
    ],
    "modelAnswer": "This is Sarah. She is a doctor. She works in a hospital. She helps sick people. She is kind and smart. She loves her job."
  },
  {
    "num": 3,
    "title": "Saturday in the Park",
    "ar": "السبت في الحديقة",
    "banner": "🌳   🌳   👧 (Lina)   🎨   🚴 (Rami)   ⚽   🧒 (Adam)   ☀️",
    "keyWords": [
      "park",
      "painting",
      "riding a bike",
      "playing football",
      "Saturday"
    ],
    "questions": [
      {
        "q": "Where are the children?",
        "options": [
          "In the park.",
          "At school.",
          "At the beach."
        ],
        "answer": "In the park."
      },
      {
        "q": "What does Lina enjoy?",
        "options": [
          "painting",
          "swimming",
          "fishing"
        ],
        "answer": "painting"
      },
      {
        "q": "What does Rami like?",
        "options": [
          "riding his bike",
          "reading",
          "knitting"
        ],
        "answer": "riding his bike"
      },
      {
        "q": "What does Adam love?",
        "options": [
          "playing football",
          "playing chess",
          "camping"
        ],
        "answer": "playing football"
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "the",
          "in",
          "park",
          "enjoys",
          "painting",
          "Lina",
          "."
        ],
        "answer": "Lina enjoys painting in the park."
      },
      {
        "tokens": [
          "loves",
          ".",
          "playing",
          "Adam",
          "football"
        ],
        "answer": "Adam loves playing football."
      }
    ],
    "modelAnswer": "It is Saturday. The children are in the park. Lina enjoys painting flowers. Rami likes riding his bike. Adam loves playing football. They are active and happy."
  },
  {
    "num": 4,
    "title": "My Town",
    "ar": "مدينتي",
    "banner": "🏥 (hospital)   🏦 (bank)   🕌 (mosque)   🏫 (school)   ☕ (café)   🌳 (park)   🚗",
    "keyWords": [
      "hospital",
      "bank",
      "mosque",
      "school",
      "café",
      "park",
      "between",
      "opposite"
    ],
    "questions": [
      {
        "q": "Is there a hospital?",
        "options": [
          "Yes, there is.",
          "No, there isn't."
        ],
        "answer": "Yes, there is."
      },
      {
        "q": "Where is the bank?",
        "options": [
          "Between the hospital and the mosque.",
          "Next to the school.",
          "Opposite the park."
        ],
        "answer": "Between the hospital and the mosque."
      },
      {
        "q": "Where is the café?",
        "options": [
          "Opposite the bank.",
          "Next to the mosque.",
          "Behind the school."
        ],
        "answer": "Opposite the bank."
      },
      {
        "q": "Are there shops?",
        "options": [
          "Yes, there are.",
          "No, there aren't."
        ],
        "answer": "No, there aren't."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "between",
          ".",
          "mosque",
          "hospital",
          "the",
          "bank",
          "is",
          "The",
          "and",
          "the"
        ],
        "answer": "The bank is between the hospital and the mosque."
      },
      {
        "tokens": [
          "opposite",
          "café",
          ".",
          "the",
          "bank",
          "is",
          "The"
        ],
        "answer": "The café is opposite the bank."
      }
    ],
    "modelAnswer": "This is my town. There is a hospital, a bank, a mosque and a school. The bank is between the hospital and the mosque. The café is opposite the bank. There is a big park opposite the school. My town is calm and nice."
  },
  {
    "num": 5,
    "title": "Asking the Way",
    "ar": "السؤال عن الطريق",
    "banner": "🧔 (passer-by)   👩 (Hiba)   💬   🚦   🚸   📮 (post office)   ⬆️",
    "keyWords": [
      "Excuse me",
      "the way",
      "post office",
      "traffic lights",
      "pedestrian crossing",
      "corner"
    ],
    "questions": [
      {
        "q": "What does the man want?",
        "options": [
          "The way to the post office.",
          "A ticket.",
          "A doctor."
        ],
        "answer": "The way to the post office."
      },
      {
        "q": "What must he cross?",
        "options": [
          "The pedestrian crossing.",
          "The bridge.",
          "The river."
        ],
        "answer": "The pedestrian crossing."
      },
      {
        "q": "How does he feel at the end?",
        "options": [
          "Happy and thankful.",
          "Angry.",
          "Scared."
        ],
        "answer": "Happy and thankful."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "?",
          "Excuse",
          "office",
          "you",
          "can",
          "show",
          "the",
          ",",
          ",",
          "to",
          "way",
          "post",
          "me",
          "please",
          "the",
          "me"
        ],
        "answer": "Excuse me, can you show me the way to the post office, please?"
      },
      {
        "tokens": [
          ".",
          "up",
          "this",
          "Go",
          "road"
        ],
        "answer": "Go up this road."
      }
    ],
    "modelAnswer": "A man asks Hiba: \"Excuse me, can you show me the way to the post office, please?\" Hiba says: \"Go up this road. Cross at the pedestrian crossing. It is at the corner, near the traffic lights.\" The man is happy. He says: \"Thank you!\""
  },
  {
    "num": 6,
    "title": "Summer at the Beach",
    "ar": "الصيف على الشاطئ",
    "banner": "☀️   ⛵ (Dad)   🏊 (children)   👩 (Mum)   📷   ⛱️   🦀",
    "keyWords": [
      "summer",
      "hot",
      "beach",
      "swimming",
      "fishing",
      "taking photos"
    ],
    "questions": [
      {
        "q": "What season is it?",
        "options": [
          "It is summer.",
          "It is winter.",
          "It is autumn."
        ],
        "answer": "It is summer."
      },
      {
        "q": "How is the weather?",
        "options": [
          "It is hot.",
          "It is cold.",
          "It is snowy."
        ],
        "answer": "It is hot."
      },
      {
        "q": "What are the children doing?",
        "options": [
          "They are swimming.",
          "They are skiing.",
          "They are reading."
        ],
        "answer": "They are swimming."
      },
      {
        "q": "What is Mum doing?",
        "options": [
          "She is taking photos.",
          "She is cooking.",
          "She is fishing."
        ],
        "answer": "She is taking photos."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "is",
          "and",
          ".",
          "is",
          "hot",
          "It",
          "the",
          "summer",
          "weather"
        ],
        "answer": "It is summer and the weather is hot."
      },
      {
        "tokens": [
          "are",
          ".",
          "in",
          "sea",
          "swimming",
          "the",
          "The",
          "children"
        ],
        "answer": "The children are swimming in the sea."
      }
    ],
    "modelAnswer": "It is summer and the weather is hot. The family is at the beach in Annaba. The children are swimming in the sea. Dad is fishing on the boat and Mum is taking photos. They are very happy!"
  },
  {
    "num": 7,
    "title": "Autumn in Taghit",
    "ar": "الخريف في تاغيت",
    "banner": "🌅   🐪 (brother)   ⛺ (camp)   🌴   👨‍👩‍👧 (family)   📸",
    "keyWords": [
      "autumn",
      "fresh",
      "desert",
      "sand",
      "dunes",
      "camel",
      "sunset"
    ],
    "questions": [
      {
        "q": "Where is the family?",
        "options": [
          "In the desert.",
          "In the forest.",
          "In the city."
        ],
        "answer": "In the desert."
      },
      {
        "q": "What is the brother riding?",
        "options": [
          "A camel.",
          "A horse.",
          "A bike."
        ],
        "answer": "A camel."
      },
      {
        "q": "What do they like watching?",
        "options": [
          "The sunset.",
          "TV.",
          "A match."
        ],
        "answer": "The sunset."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "are",
          "holidays",
          "Taghit",
          "We",
          "autumn",
          ".",
          "for",
          "the",
          "in"
        ],
        "answer": "We are in Taghit for the autumn holidays."
      },
      {
        "tokens": [
          "brother",
          "is",
          "a",
          "My",
          "riding",
          ".",
          "camel"
        ],
        "answer": "My brother is riding a camel."
      }
    ],
    "modelAnswer": "It is the autumn holidays. The weather in Taghit is fresh. My family and I are walking on the golden sand. My brother is riding a camel. We are staying in a camp. We like watching the sunset and taking photos."
  },
  {
    "num": 8,
    "title": "At the Train Station",
    "ar": "في محطة القطار",
    "banner": "🚆 (train)   👨 (Dad)   🎫 (tickets)   👩 (Mum)   🧳 (luggage)   🕗",
    "keyWords": [
      "train station",
      "train",
      "tickets",
      "luggage",
      "travelling",
      "Oran"
    ],
    "questions": [
      {
        "q": "Where is the family?",
        "options": [
          "At the train station.",
          "At the airport.",
          "At the beach."
        ],
        "answer": "At the train station."
      },
      {
        "q": "How are they travelling?",
        "options": [
          "By train.",
          "By plane.",
          "By boat."
        ],
        "answer": "By train."
      },
      {
        "q": "Who has the tickets?",
        "options": [
          "Dad.",
          "Mum.",
          "The pilot."
        ],
        "answer": "Dad."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          "to",
          ".",
          "are",
          "Oran",
          "by",
          "We",
          "train",
          "going"
        ],
        "answer": "We are going to Oran by train."
      },
      {
        "tokens": [
          "by",
          "travelling",
          ".",
          "train",
          "love",
          "I"
        ],
        "answer": "I love travelling by train."
      }
    ],
    "modelAnswer": "We are at the train station. We are going to Oran by train. Dad has the tickets and Mum has the luggage. I love travelling by train because it is fast and comfortable."
  },
  {
    "num": 9,
    "title": "Winter in Tikjda",
    "ar": "الشتاء في تيكجدة",
    "banner": "🏔️   ⛷️ (Rahaf)   ⛄ (snowman)   ❄️   ❄️   🚌 (bus)",
    "keyWords": [
      "winter",
      "cold",
      "snow",
      "skiing",
      "snowman",
      "cousins"
    ],
    "questions": [
      {
        "q": "What season is it?",
        "options": [
          "Winter.",
          "Summer.",
          "Spring."
        ],
        "answer": "Winter."
      },
      {
        "q": "How is the weather?",
        "options": [
          "Cold.",
          "Hot.",
          "Warm."
        ],
        "answer": "Cold."
      },
      {
        "q": "What is Rahaf doing?",
        "options": [
          "She is skiing.",
          "She is swimming.",
          "She is fishing."
        ],
        "answer": "She is skiing."
      },
      {
        "q": "How did they travel?",
        "options": [
          "By bus.",
          "By plane.",
          "On foot."
        ],
        "answer": "By bus."
      }
    ],
    "wordOrders": [
      {
        "tokens": [
          ".",
          "and",
          "winter",
          "is",
          "weather",
          "is",
          "cold",
          "the",
          "It"
        ],
        "answer": "It is winter and the weather is cold."
      },
      {
        "tokens": [
          ".",
          "making",
          "and",
          "skiing",
          "are",
          "snowman",
          "We",
          "a"
        ],
        "answer": "We are skiing and making a snowman."
      }
    ],
    "modelAnswer": "It is winter and the weather is cold. Rahaf is in Tikjda with her cousins. They are travelling by bus. They are skiing and making a big snowman. What fun!"
  }
];

export const STORIES_5AP: WorkbookStory5AP[] = [
  {
    "num": 1,
    "title": "Grandpa's Hobby",
    "ar": "هواية الجدّ",
    "panels": [
      {
        "icons": "👴💈",
        "en": "This is my grandpa Ahmed. He is a barber."
      },
      {
        "icons": "✂️💇‍♂️",
        "en": "He cuts hair in his barber's shop."
      },
      {
        "icons": "📅🏞️🎣",
        "en": "On Fridays, he enjoys fishing by the river."
      },
      {
        "icons": "🐟😄",
        "en": "He loves his hobby. He is patient and calm."
      }
    ],
    "trueFalse": [
      {
        "statement": "Grandpa Ahmed is a baker.",
        "answer": false
      },
      {
        "statement": "He works in a barber's shop.",
        "answer": true
      },
      {
        "statement": "He goes fishing on Fridays.",
        "answer": true
      },
      {
        "statement": "He is angry and messy.",
        "answer": false
      }
    ]
  },
  {
    "num": 2,
    "title": "Lost in the City",
    "ar": "ضائع في المدينة",
    "panels": [
      {
        "icons": "🧒🏙️❓",
        "en": "Adam is new in Oran. He wants to go to the library."
      },
      {
        "icons": "🧒💬👵",
        "en": "“Excuse me, can you show me the way to the library, please?”"
      },
      {
        "icons": "⬆️🚸⬅️",
        "en": "“Go straight ahead, cross the road and turn left.”"
      },
      {
        "icons": "📚🏛️😊",
        "en": "The library is next to the museum. “Thank you!” “You are welcome.”"
      }
    ],
    "trueFalse": [
      {
        "statement": "Adam wants to go to the hospital.",
        "answer": false
      },
      {
        "statement": "He must turn left.",
        "answer": true
      },
      {
        "statement": "The library is next to the museum.",
        "answer": true
      },
      {
        "statement": "Adam lives in Oran for a long time.",
        "answer": false
      }
    ]
  },
  {
    "num": 3,
    "title": "Sami's Trip to Bejaia",
    "ar": "رحلة سامي إلى بجاية",
    "panels": [
      {
        "icons": "🏠🧳👨‍👩‍👦",
        "en": "It is summer. Sami and his family are preparing their luggage."
      },
      {
        "icons": "🚗🛣️☀️",
        "en": "They are travelling to Bejaia by car."
      },
      {
        "icons": "🏖️🏊📷",
        "en": "At the beach, Sami is swimming and his sister is taking photos."
      },
      {
        "icons": "🌅🍦😊",
        "en": "In the evening, they eat ice cream. What a great day!"
      }
    ],
    "trueFalse": [
      {
        "statement": "It is winter.",
        "answer": false
      },
      {
        "statement": "They are travelling by car.",
        "answer": true
      },
      {
        "statement": "Sami is swimming.",
        "answer": true
      },
      {
        "statement": "His sister is fishing.",
        "answer": false
      }
    ]
  }
];

export const REORDER_5AP: Array<{ tokens: string[]; answer: string }> = [
  {
    "tokens": [
      "father",
      "is",
      "My",
      "a",
      ".",
      "surgeon"
    ],
    "answer": "My father is a surgeon."
  },
  {
    "tokens": [
      "?",
      "What",
      "your",
      "is",
      "job"
    ],
    "answer": "What is your job?"
  },
  {
    "tokens": [
      "a",
      ".",
      "painter",
      "I",
      "am"
    ],
    "answer": "I am a painter."
  },
  {
    "tokens": [
      "park",
      "in",
      "playing",
      "football",
      "the",
      "like",
      "I",
      "."
    ],
    "answer": "I like playing football in the park."
  },
  {
    "tokens": [
      "What",
      "favourite",
      "hobby",
      "your",
      "?",
      "is"
    ],
    "answer": "What is your favourite hobby?"
  },
  {
    "tokens": [
      "We",
      "Sundays",
      "playing",
      ".",
      "on",
      "prefer",
      "football"
    ],
    "answer": "We prefer playing football on Sundays."
  },
  {
    "tokens": [
      "café",
      "there",
      "?",
      "Is",
      "a",
      "nearby"
    ],
    "answer": "Is there a café nearby?"
  },
  {
    "tokens": [
      "the",
      "to",
      "next",
      ".",
      "The",
      "office",
      "bank",
      "is",
      "post"
    ],
    "answer": "The post office is next to the bank."
  },
  {
    "tokens": [
      "is",
      "the",
      "behind",
      ".",
      "hospital",
      "My",
      "house"
    ],
    "answer": "My house is behind the hospital."
  },
  {
    "tokens": [
      "me",
      "the",
      "the",
      "show",
      "way",
      "park",
      "Can",
      "?",
      "to",
      "you"
    ],
    "answer": "Can you show me the way to the park?"
  },
  {
    "tokens": [
      ".",
      "ahead",
      "straight",
      "left",
      "turn",
      "and",
      "Go"
    ],
    "answer": "Go straight ahead and turn left."
  },
  {
    "tokens": [
      ".",
      "going",
      "We",
      "Oran",
      "holidays",
      "to",
      "the",
      "are",
      "for"
    ],
    "answer": "We are going to Oran for the holidays."
  },
  {
    "tokens": [
      "Where",
      "you",
      "spring",
      "holidays",
      "going",
      "for",
      "are",
      "?",
      "the"
    ],
    "answer": "Where are you going for the spring holidays?"
  },
  {
    "tokens": [
      "prefer",
      "I",
      "travelling",
      "car",
      ".",
      "by"
    ],
    "answer": "I prefer travelling by car."
  },
  {
    "tokens": [
      "do",
      "How",
      "travelling",
      "you",
      "like",
      "?"
    ],
    "answer": "How do you like travelling?"
  }
];

export const PUNCTUATION_5AP: Array<{ raw: string; answer: string }> = [
  {
    "raw": "my name is samir i am from algeria",
    "answer": "My name is Samir. I am from Algeria."
  },
  {
    "raw": "ahmed and rafik are painters",
    "answer": "Ahmed and Rafik are painters."
  },
  {
    "raw": "every saturday fatima enjoys jogging in the park",
    "answer": "Every Saturday, Fatima enjoys jogging in the park."
  },
  {
    "raw": "what do you do on fridays sami",
    "answer": "What do you do on Fridays, Sami?"
  },
  {
    "raw": "is there a bank nearby",
    "answer": "Is there a bank nearby?"
  },
  {
    "raw": "samir s hometown is tipaza",
    "answer": "Samir's hometown is Tipaza."
  },
  {
    "raw": "where are you from walid",
    "answer": "Where are you from, Walid?"
  },
  {
    "raw": "i am from gaza",
    "answer": "I am from Gaza."
  },
  {
    "raw": "where do you want to travel selma",
    "answer": "Where do you want to travel, Selma?"
  },
  {
    "raw": "rima is egyptian she loves camping",
    "answer": "Rima is Egyptian. She loves camping."
  },
  {
    "raw": "are you a nurse nabil yes i am",
    "answer": "Are you a nurse, Nabil? Yes, I am."
  }
];

export const SEPARATE_5AP: Array<{ glued: string; answer: string }> = [
  {
    "glued": "IwanttogotoTunisia.",
    "answer": "I want to go to Tunisia."
  },
  {
    "glued": "Ienjoytravellingbyplane.",
    "answer": "I enjoy travelling by plane."
  },
  {
    "glued": "Mydadpreferstravellingbytrain.",
    "answer": "My dad prefers travelling by train."
  },
  {
    "glued": "Thereisaparknexttomyhouse.",
    "answer": "There is a park next to my house."
  },
  {
    "glued": "Shelovesreadingbooks.",
    "answer": "She loves reading books."
  },
  {
    "glued": "Heisamechanic.",
    "answer": "He is a mechanic."
  },
  {
    "glued": "Turnleftatthebridge.",
    "answer": "Turn left at the bridge."
  }
];

export const MISTAKES_5AP: Array<{ wrong: string; answer: string }> = [
  {
    "wrong": "My brother is a teacher. She works in an school.",
    "answer": "My brother is a teacher. He works in a school."
  },
  {
    "wrong": "This is my mother. He is writing an book.",
    "answer": "This is my mother. She is writing a book."
  },
  {
    "wrong": "Lina love painting. It is his favourite hobby.",
    "answer": "Lina loves painting. It is her favourite hobby."
  },
  {
    "wrong": "There is many shops in my town.",
    "answer": "There are many shops in my town."
  },
  {
    "wrong": "We is going to Oran by car.",
    "answer": "We are going to Oran by car."
  },
  {
    "wrong": "I prefer travelling on plane.",
    "answer": "I prefer travelling by plane."
  },
  {
    "wrong": "She is a engineer. She work in an office.",
    "answer": "She is an engineer. She works in an office."
  },
  {
    "wrong": "Is their a café nearby?",
    "answer": "Is there a café nearby?"
  }
];

export const CARDS_5AP: WorkbookCard5AP[] = [
  {
    "num": 1,
    "title": "Card 1 · Jobs & Occupations",
    "fields": [
      {
        "label": "Name",
        "value": "Linda"
      },
      {
        "label": "Age",
        "value": "38"
      },
      {
        "label": "Job",
        "value": "surgeon"
      },
      {
        "label": "Place of work",
        "value": "hospital"
      },
      {
        "label": "Activity",
        "value": "practises surgery"
      }
    ],
    "template": "Linda is .................... years old. She is a ..................... She works in a ..................... She .................... surgery. She is smart and brave.",
    "goalPrompt": "Now write about you, your family or a friend (10 words):",
    "modelAnswer": "Linda is 38 years old. She is a surgeon. She works in a hospital. She practises surgery. She is smart and brave."
  },
  {
    "num": 2,
    "title": "Card 2 · Hobbies",
    "fields": [
      {
        "label": "Name",
        "value": "Farid"
      },
      {
        "label": "Job",
        "value": "dustman"
      },
      {
        "label": "Activity",
        "value": "cleans the streets"
      },
      {
        "label": "Hobby",
        "value": "swimming"
      },
      {
        "label": "Frequency",
        "value": "on Saturdays"
      }
    ],
    "template": "This is Farid. He is a ..................... He .................... the streets. His favourite hobby is ..................... He goes swimming on .....................",
    "goalPrompt": "Now write about you, your family or a friend (10 words):",
    "modelAnswer": "This is Farid. He is a dustman. He cleans the streets. His favourite hobby is swimming. He goes swimming on Saturdays."
  },
  {
    "num": 3,
    "title": "Card 3 · My Town: Amenities",
    "fields": [
      {
        "label": "Name",
        "value": "Yasmine"
      },
      {
        "label": "City",
        "value": "Tlemcen"
      },
      {
        "label": "Location",
        "value": "west"
      },
      {
        "label": "Amenities",
        "value": "schools, a big market"
      },
      {
        "label": "House",
        "value": "next to a bakery"
      }
    ],
    "template": "My name is Yasmine. I live in ..................... It is in the .................... of Algeria. In my city, there are schools and a big ..................... My house is .................... a bakery.",
    "goalPrompt": "Now write about you, your family or a friend (15 words):",
    "modelAnswer": "My name is Yasmine. I live in Tlemcen. It is in the west of Algeria. In my city, there are schools and a big market. My house is next to a bakery."
  },
  {
    "num": 4,
    "title": "Card 4 · Directions & Signs",
    "fields": [
      {
        "label": "Place",
        "value": "museum"
      },
      {
        "label": "Step 1",
        "value": "⬆️ straight ahead"
      },
      {
        "label": "Step 2",
        "value": "2️⃣ second turning ⬅️"
      },
      {
        "label": "Landmark",
        "value": "opposite the park"
      }
    ],
    "template": "Go .................... ahead. Take the .................... turning on the ..................... The museum is .................... the park.",
    "goalPrompt": "Now write about you, your family or a friend (15 words):",
    "modelAnswer": "Go straight ahead. Take the second turning on the left. The museum is opposite the park."
  },
  {
    "num": 5,
    "title": "Card 5 · Holidays",
    "fields": [
      {
        "label": "Season",
        "value": "summer"
      },
      {
        "label": "Weather",
        "value": "hot"
      },
      {
        "label": "Destination",
        "value": "Djidjel"
      },
      {
        "label": "Location",
        "value": "east"
      },
      {
        "label": "Partner",
        "value": "family"
      },
      {
        "label": "Transport",
        "value": "car"
      }
    ],
    "template": "It is .................... and the weather is ..................... I am going to .................... with my ..................... It is in the .................... of Algeria. We are travelling by .....................",
    "goalPrompt": "Now write about you, your family or a friend (20 words):",
    "modelAnswer": "It is summer and the weather is hot. I am going to Djidjel with my family. It is in the east of Algeria. We are travelling by car."
  },
  {
    "num": 6,
    "title": "Card 6 · Travelling",
    "fields": [
      {
        "label": "Country",
        "value": "Palestine"
      },
      {
        "label": "City",
        "value": "Jerusalem"
      },
      {
        "label": "Transport",
        "value": "plane"
      },
      {
        "label": "Place of interest",
        "value": "Al-Aqsa Mosque"
      }
    ],
    "template": "I want to travel to ..................... I want to visit ..................... I prefer travelling by ..................... I want to see .................... Mosque.",
    "goalPrompt": "Now write about you, your family or a friend (20 words):",
    "modelAnswer": "I want to travel to Palestine. I want to visit Jerusalem. I prefer travelling by plane. I want to see Al-Aqsa Mosque."
  }
];

export const WRITING_CHECKLIST_5AP: string[] = [
  "Every sentence starts with a capital letter.",
  "Every sentence ends with . ? or !",
  "“I” and names are always capital letters.",
  "He / she + verb + s (he works, she loves).",
  "I have enough words."
];

export const DICTATION_5AP: string[] = [
  "My uncle is a mechanic.",
  "She works in a hospital.",
  "I enjoy reading on Fridays.",
  "My favourite hobby is swimming.",
  "There is a park next to my house.",
  "Turn left at the traffic lights.",
  "We are going to the beach.",
  "I prefer travelling by train."
];
