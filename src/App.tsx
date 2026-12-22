import { Capacitor } from '@capacitor/core';
import { useCallback, useEffect, useState } from 'react';
import { AdventureMap } from './components/AdventureMap';
import { DescribeSituation5AP } from './components/DescribeSituation5AP';
import {
  FairBackground,
  FairSvgDefs,
  HOME_ISLAND_IMAGE_URL,
  PARK_IMAGE_URL,
} from './components/FairSprites';
import { FunGames5AP } from './components/FunGames5AP';
import { HomeHub } from './components/HomeHub';
import { LandingPage, SiteLang } from './components/LandingPage';
import { LessonScreen } from './components/LessonScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { PronunciationScreen } from './components/PronunciationScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultData, ResultScreen } from './components/ResultScreen';
import { TopHud } from './components/TopHud';
import { WritingLab5AP } from './components/WritingLab5AP';
import { FUN_LEVEL, LEVELS, LevelConfig } from './data/curriculum';
import { setAudioMuted, sfx, stopSpeaking } from './utils/audio';
import { usePwaStatus } from './utils/pwa';
import {
  loadFunGamesProgress,
  loadLevelProgress,
  loadPracticeProgress,
  loadSituationsProgress,
  loadWritingProgress,
  saveLevelProgress,
} from './utils/storage';

type ScreenId =
  | 'landing'
  | 'home'
  | 'map'
  | 'lesson'
  | 'quiz'
  | 'result'
  | 'practice'
  | 'pronunciation'
  | 'games'
  | 'situations'
  | 'writing';

const BACK_MAP: Record<Exclude<ScreenId, 'home' | 'landing'>, ScreenId> = {
  map: 'home',
  lesson: 'map',
  quiz: 'map',
  result: 'map',
  practice: 'home',
  pronunciation: 'home',
  games: 'home',
  situations: 'home',
  writing: 'home',
};

const SITE_LANG_KEY = 'funfair_site_lang';

function loadSiteLang(): SiteLang {
  try {
    const saved = window.localStorage.getItem(SITE_LANG_KEY);
    return saved === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const isNativeApp = Capacitor.isNativePlatform();
  const [screen, setScreen] = useState<ScreenId>(isNativeApp ? 'home' : 'landing');
  const [siteLang, setSiteLang] = useState<SiteLang>(loadSiteLang);
  const [muted, setMuted] = useState(false);

  const handleChangeSiteLang = useCallback((nextLang: SiteLang) => {
    setSiteLang(nextLang);
    try {
      window.localStorage.setItem(SITE_LANG_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = siteLang;
  }, [siteLang]);

  const { isOffline } = usePwaStatus();

  const [levelProgress, setLevelProgress] = useState<number[]>(loadLevelProgress);
  const [levelIndex, setLevelIndex] = useState(0);
  const [activeLevel, setActiveLevel] = useState<LevelConfig>(LEVELS[0]);
  const [isFunMode, setIsFunMode] = useState(false);
  const [practiceUnit, setPracticeUnit] = useState(0);
  const [practiceReturnTo, setPracticeReturnTo] = useState<ScreenId>('home');
  const [quizRunKey, setQuizRunKey] = useState(0);
  const [resultData, setResultData] = useState<ResultData | null>(null);

  const bonusStars =
    Object.values(loadPracticeProgress()).reduce((a, b) => a + b, 0) +
    Object.values(loadFunGamesProgress()).reduce((a, b) => a + b, 0) +
    Object.values(loadSituationsProgress()).reduce((a, b) => a + b, 0) +
    Object.values(loadWritingProgress()).reduce((a, b) => a + b, 0);

  const totalStars =
    levelProgress.reduce((sum, n) => sum + n, 0) + Math.min(999, bonusStars);

  const navigate = useCallback((next: ScreenId) => {
    stopSpeaking();
    setScreen(next);
  }, []);

  const handleBack = useCallback(() => {
    if (screen === 'home' || screen === 'landing') return;
    stopSpeaking();
    sfx.tap();
    if (screen === 'practice') {
      setScreen(practiceReturnTo);
    } else if (isFunMode && (screen === 'quiz' || screen === 'result')) {
      setScreen('games');
    } else {
      setScreen(BACK_MAP[screen]);
    }
  }, [screen, isFunMode, practiceReturnTo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && screen !== 'home' && screen !== 'landing') {
        handleBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, handleBack]);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setAudioMuted(nextMuted);
  };

  const openPractice = (unitIdx: number, returnTo: ScreenId) => {
    setPracticeUnit(unitIdx);
    setPracticeReturnTo(returnTo);
    navigate('practice');
  };

  const openLesson = (index: number) => {
    setLevelIndex(index);
    setActiveLevel(LEVELS[index] || LEVELS[0]);
    setIsFunMode(false);
    navigate('lesson');
  };

  const startQuiz = () => {
    setQuizRunKey((prev) => prev + 1);
    navigate('quiz');
  };

  const handleQuizFinish = (errors: number, totalQuestions: number) => {
    const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
    if (!isFunMode) {
      setLevelProgress((prev) => {
        if (stars <= prev[levelIndex]) return prev;
        const next = prev.slice();
        next[levelIndex] = stars;
        saveLevelProgress(next);
        return next;
      });
    }
    sfx.win();
    setResultData({
      stars,
      title:
        !isFunMode && levelIndex === LEVELS.length - 1
          ? 'Challenge Complete!'
          : stars === 3
            ? 'Excellent!'
            : stars === 2
              ? 'Well done!'
              : 'Good job!',
      englishText:
        errors === 0
          ? `${totalQuestions} answers, no mistakes!`
          : `You finished “${activeLevel.name}” with ${errors} mistake${errors > 1 ? 's' : ''}.`,
      arabicText:
        errors === 0
          ? 'ولا خطأ واحد، رائع!'
          : 'واصل التدرّب لتحصل على 3 نجوم!',
      showNext: !isFunMode && levelIndex < LEVELS.length - 1,
      nextLabel: 'Next lesson',
    });
    navigate('result');
  };

  if (screen === 'landing') {
    return (
      <LandingPage
        lang={siteLang}
        onChangeLang={handleChangeSiteLang}
        onLaunchApp={(target = 'home') => {
          sfx.tap();
          if (target === 'practice') {
            openPractice(0, 'home');
          } else {
            navigate(target);
          }
        }}
      />
    );
  }

  return (
    <div className="fair-app">
      <FairSvgDefs />
      <FairBackground
        soft={screen !== 'home' && screen !== 'map'}
        imageUrl={
          screen === 'map' ||
          screen === 'lesson' ||
          screen === 'quiz' ||
          screen === 'result'
            ? PARK_IMAGE_URL
            : HOME_ISLAND_IMAGE_URL
        }
      />

      <TopHud
        muted={muted}
        totalStars={totalStars}
        showBack={screen !== 'home'}
        isOffline={isOffline}
        onToggleMute={handleToggleMute}
        onBack={handleBack}
      />

      {screen === 'home' && (
        <HomeHub
          onOpenFun={() => {
            sfx.tap();
            navigate('games');
          }}
          onOpenMap={() => {
            sfx.tap();
            navigate('map');
          }}
          onOpenWriting={() => {
            sfx.tap();
            navigate('writing');
          }}
          onOpenPronunciation={() => {
            sfx.tap();
            navigate('pronunciation');
          }}
          onOpenPractice={() => {
            sfx.tap();
            openPractice(0, 'home');
          }}
          onOpenSituations={() => {
            sfx.tap();
            navigate('situations');
          }}
          onOpenPortal={
            !isNativeApp
              ? () => {
                  sfx.tap();
                  navigate('landing');
                }
              : undefined
          }
          portalLabel={siteLang === 'fr' ? '← Site principal' : '← Main Site'}
        />
      )}

      {screen === 'map' && (
        <AdventureMap
          progress={levelProgress}
          onSelectLevel={(index) => {
            sfx.tap();
            openLesson(index);
          }}
          onOpenPractice={() => {
            sfx.tap();
            openPractice(0, 'map');
          }}
        />
      )}

      {screen === 'lesson' && (
        <LessonScreen
          levelIndex={levelIndex}
          onStartQuiz={() => {
            sfx.tap();
            startQuiz();
          }}
          onOpenPractice={() => {
            sfx.tap();
            openPractice(levelIndex < 6 ? levelIndex : 0, 'lesson');
          }}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          level={activeLevel}
          runKey={quizRunKey}
          onFinish={handleQuizFinish}
        />
      )}

      {screen === 'result' && resultData && (
        <ResultScreen
          data={resultData}
          onNext={() => {
            sfx.tap();
            openLesson(levelIndex + 1);
          }}
          onAgain={() => {
            sfx.tap();
            startQuiz();
          }}
        />
      )}

      {screen === 'practice' && <PracticeScreen initialUnitIndex={practiceUnit} />}
      {screen === 'pronunciation' && <PronunciationScreen />}
      {screen === 'games' && (
        <FunGames5AP
          onStartQuickQuiz={() => {
            sfx.tap();
            setActiveLevel(FUN_LEVEL);
            setIsFunMode(true);
            setQuizRunKey((prev) => prev + 1);
            navigate('quiz');
          }}
        />
      )}
      {screen === 'situations' && <DescribeSituation5AP />}
      {screen === 'writing' && <WritingLab5AP />}
    </div>
  );
}
