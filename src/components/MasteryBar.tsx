import { CheckCircle2, HelpCircle, Star, XCircle } from 'lucide-react';
import type { MasteryLevel } from '../types';

interface MasteryBarProps {
  level?: MasteryLevel;
  isFavorite: boolean;
  onRate: (level: MasteryLevel) => void;
  onToggleFav: () => void;
}

export function MasteryBar({ level, isFavorite, onRate, onToggleFav }: MasteryBarProps) {
  return (
    <div className="mastery-bar">
      <div className="mastery-pills" role="group" aria-label="掌握程度自评">
        <button
          type="button"
          className={`mastery-btn is-hard ${level === 'hard' ? 'is-active' : ''}`}
          onClick={() => onRate('hard')}
        >
          <XCircle size={15} />
          <span>不会</span>
        </button>
        <button
          type="button"
          className={`mastery-btn is-fuzzy ${level === 'fuzzy' ? 'is-active' : ''}`}
          onClick={() => onRate('fuzzy')}
        >
          <HelpCircle size={15} />
          <span>模糊</span>
        </button>
        <button
          type="button"
          className={`mastery-btn is-mastered ${level === 'mastered' ? 'is-active' : ''}`}
          onClick={() => onRate('mastered')}
        >
          <CheckCircle2 size={15} />
          <span>牢记</span>
        </button>
      </div>
      <button
        type="button"
        className={`icon-btn ${isFavorite ? 'is-active' : ''}`}
        aria-label={isFavorite ? '取消收藏' : '加入收藏'}
        onClick={onToggleFav}
      >
        <Star size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}
