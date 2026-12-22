import React from 'react';
import { SpeakerId } from '../data/activityIntros';
import { sfx, speak } from '../utils/audio';
import { useCompanion } from '../utils/companion';
import { CharacterMascot, MascotMood } from './CharacterMascot';

interface MascotGuideBarProps {
  speaker: SpeakerId;
  mood?: MascotMood;
  en: string;
  ar?: string;
  reactionKey?: number;
  compact?: boolean;
  onTapGirl: () => void;
  onTapBoy: () => void;
  onReplay: () => void;
}

/**
 * Voice-only bottom-right companion switcher:
 * Shows the user's chosen character (Lina or Amine) with live lip-sync.
 * Clicking switches immediately between Lina and Amine at any point in the adventure!
 */
export const MascotGuideBar: React.FC<MascotGuideBarProps> = ({
  onTapGirl,
  onTapBoy,
}) => {
  const [companion, , toggleCompanion] = useCompanion();
  const otherLabel = companion === 'girl' ? 'Amine' : 'Lina';
  const currentLabel = companion === 'girl' ? 'Lina' : 'Amine';

  return (
    <div className="guide-mini-dock" role="region" aria-label="Active companion switcher">
      <button
        type="button"
        className={`companion-corner-btn ${companion}`}
        onClick={() => {
          const next = toggleCompanion();
          if (next === 'girl') onTapGirl();
          else onTapBoy();
        }}
        aria-label={`${currentLabel} — click to switch to ${otherLabel}`}
        title={`${currentLabel} ⇄ ${otherLabel}`}
      >
        <CharacterMascot
          character={companion}
          variant="portrait"
          autoLipSync
          height={52}
        />
        <span className={`companion-corner-tag ${companion}`}>
          {currentLabel} <span aria-hidden="true">⇄</span>
        </span>
      </button>
    </div>
  );
};

/**
 * Standalone bottom-right companion switcher for screens without MascotGuideBar
 * (e.g., QuizScreen & ResultScreen).
 */
export const CompanionSwitchCorner: React.FC = () => {
  const [companion, , toggleCompanion] = useCompanion();
  const otherLabel = companion === 'girl' ? 'Amine' : 'Lina';
  const currentLabel = companion === 'girl' ? 'Lina' : 'Amine';

  return (
    <div className="guide-mini-dock" role="region" aria-label="Active companion switcher">
      <button
        type="button"
        className={`companion-corner-btn ${companion}`}
        onClick={() => {
          sfx.greet();
          const next = toggleCompanion();
          speak(
            next === 'girl' ? "Hi, I'm Lina! Let's continue!" : "Hi, I'm Amine! Let's continue!",
            0.86,
            next
          );
        }}
        aria-label={`${currentLabel} — click to switch to ${otherLabel}`}
        title={`${currentLabel} ⇄ ${otherLabel}`}
      >
        <CharacterMascot
          character={companion}
          variant="portrait"
          autoLipSync
          height={52}
        />
        <span className={`companion-corner-tag ${companion}`}>
          {currentLabel} <span aria-hidden="true">⇄</span>
        </span>
      </button>
    </div>
  );
};
