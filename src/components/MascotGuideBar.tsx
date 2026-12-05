import React from 'react';
import { SpeakerId } from '../data/activityIntros';
import { CharacterMascot, MascotMood } from './CharacterMascot';
import { SpeakerIcon } from './FairSprites';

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

export const MascotGuideBar: React.FC<MascotGuideBarProps> = ({
  speaker,
  mood = 'wave',
  en,
  ar,
  reactionKey = 0,
  compact = false,
  onTapGirl,
  onTapBoy,
  onReplay,
}) => {
  const mascotHeight = compact ? 46 : 54;
  const girlMood: MascotMood = speaker === 'girl' ? mood : 'proud';
  const boyMood: MascotMood = speaker === 'boy' ? mood : 'proud';

  return (
    <div
      className={`mascot-guide-bar${compact ? ' compact' : ''}`}
      role="region"
      aria-label="Lina and Amine activity guides"
    >
      <button
        type="button"
        className={`guide-actor-btn left${speaker === 'girl' ? ' active' : ''}`}
        onClick={onTapGirl}
        aria-label="Lina guide — tap to listen"
      >
        <CharacterMascot
          character="girl"
          mood={girlMood}
          look="right"
          autoLipSync={speaker === 'girl'}
          reactionKey={speaker === 'girl' ? reactionKey : 0}
          interactive
          height={mascotHeight}
        />
        <span className="guide-actor-tag lina">Lina</span>
      </button>

      <button
        type="button"
        className={`guide-speech-bubble ${speaker}`}
        onClick={onReplay}
        aria-live="polite"
        aria-label="Replay guide message"
      >
        <div className="guide-bubble-head">
          <span className={`guide-speaker-pill ${speaker}`}>
            {speaker === 'girl' ? 'Lina' : 'Amine'}
          </span>
          <span className="guide-replay-ico" aria-hidden="true">
            <SpeakerIcon size={15} waves={1} />
          </span>
        </div>
        <span className="guide-bubble-en">{en}</span>
        {ar && <small className="guide-bubble-ar ar">{ar}</small>}
      </button>

      <button
        type="button"
        className={`guide-actor-btn right${speaker === 'boy' ? ' active' : ''}`}
        onClick={onTapBoy}
        aria-label="Amine guide — tap to listen"
      >
        <CharacterMascot
          character="boy"
          mood={boyMood}
          look="left"
          autoLipSync={speaker === 'boy'}
          reactionKey={speaker === 'boy' ? reactionKey : 0}
          interactive
          height={mascotHeight}
        />
        <span className="guide-actor-tag amine">Amine</span>
      </button>
    </div>
  );
};
