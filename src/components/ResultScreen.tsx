import React, { useMemo, useState } from 'react';
import { useCompanion } from '../utils/companion';
import { sfx, speak } from '../utils/audio';
import { CharacterMascot, MascotMood } from './CharacterMascot';
import { StarIcon } from './FairSprites';
import { CompanionSwitchCorner } from './MascotGuideBar';

export interface ResultData {
  stars: number;
  title: string;
  englishText: string;
  arabicText: string;
  showNext: boolean;
  nextLabel: string;
}

interface ResultScreenProps {
  data: ResultData;
  onNext: () => void;
  onAgain: () => void;
}

const CONFETTI_COLORS = ['#ffd24d', '#ff5fa2', '#5aa8ff', '#5fd47a', '#e0302a', '#b48cf0'];

export const ResultScreen: React.FC<ResultScreenProps> = ({ data, onNext, onAgain }) => {
  const [companion] = useCompanion();
  const [girlBump, setGirlBump] = useState(0);
  const [boyBump, setBoyBump] = useState(0);

  const girlMood: MascotMood =
    data.stars >= 3 ? 'celebrate' : data.stars === 2 ? 'cheer' : 'wave';
  const boyMood: MascotMood =
    data.stars >= 3 ? 'celebrate' : data.stars === 2 ? 'cheer' : 'proud';

  const confettiPieces = useMemo(() => {
    if (data.stars < 2) return [];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: `${Math.random() * 0.6}s`,
      duration: `${1.8 + Math.random() * 0.9}s`,
    }));
  }, [data.stars, data.title, data.englishText]);

  return (
    <section className="scr" aria-label="Result">
      {confettiPieces.map((piece) => (
        <i
          key={piece.id}
          className="cf"
          aria-hidden="true"
          style={{
            left: piece.left,
            background: piece.background,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
        />
      ))}

      <div className="halo" aria-hidden="true" />
      <div className="result-title-row">
        <img
          src={
            data.stars === 3
              ? '/assets/icons/reward_champion.png?v=4'
              : data.stars === 2
                ? '/assets/icons/reward_excellent.png?v=4'
                : '/assets/icons/reward_keep_going.png?v=4'
          }
          alt=""
          aria-hidden="true"
          className="result-reward-badge"
        />
        <h1 className="sign top" style={{ fontSize: 34 }}>
          {data.title}
        </h1>
        <img
          src={
            data.stars === 3
              ? '/assets/icons/reward_super_star.png?v=4'
              : data.stars === 2
                ? '/assets/icons/reward_great_job.png?v=4'
                : '/assets/icons/reward_best_effort.png?v=4'
          }
          alt=""
          aria-hidden="true"
          className="result-reward-badge"
        />
      </div>

      <div
        style={{
          display: 'flex',
          gap: 12,
          margin: '10px 0 4px',
          position: 'relative',
          zIndex: 1,
          flex: 'none',
        }}
        aria-label={`${data.stars} of 3 stars`}
      >
        {[0, 1, 2].map((k) => (
          <span
            key={k}
            className={k < data.stars ? 'rstar-on' : ''}
            style={{
              display: 'inline-block',
              animation: `popStar .55s ${k * 0.2}s cubic-bezier(.34,1.56,.64,1) both`,
            }}
          >
            <StarIcon on={k < data.stars} size={52} />
          </span>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          gap: 18,
          alignItems: 'flex-end',
          height: 'clamp(124px, 21dvh, 166px)',
          flex: 'none',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <button
          type="button"
          className="mascot-tap"
          aria-label="Cheer with Lina"
          style={{ opacity: companion === 'girl' ? 1 : 0.72 }}
          onClick={() => {
            sfx.cheer();
            speak(data.title);
            setGirlBump((n) => n + 1);
          }}
        >
          <CharacterMascot
            character="girl"
            mood={girlMood}
            look="right"
            reactionKey={girlBump}
            autoLipSync={girlBump > 0}
            interactive
            height="clamp(120px, 20dvh, 162px)"
          />
        </button>
        <button
          type="button"
          className="mascot-tap"
          aria-label="Cheer with Amine"
          style={{ opacity: companion === 'boy' ? 1 : 0.72 }}
          onClick={() => {
            sfx.cheer();
            speak(data.stars === 3 ? 'Amazing job!' : 'Well done!');
            setBoyBump((n) => n + 1);
          }}
        >
          <CharacterMascot
            character="boy"
            mood={boyMood}
            look="left"
            reactionKey={boyBump}
            autoLipSync={boyBump > 0}
            interactive
            height="clamp(118px, 20dvh, 160px)"
          />
        </button>
      </div>

      <div className="panel" style={{ marginTop: 8 }}>
        <p style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>
          {data.englishText}
          <span className="ar" style={{ display: 'block', fontSize: 16, color: '#6b5d3e' }}>
            {data.arabicText}
          </span>
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          {data.showNext && (
            <button className="go" type="button" onClick={onNext}>
              {data.nextLabel}
            </button>
          )}
          <button className="go alt" type="button" onClick={onAgain}>
            Play again
          </button>
        </div>
      </div>

      <CompanionSwitchCorner />
    </section>
  );
};
