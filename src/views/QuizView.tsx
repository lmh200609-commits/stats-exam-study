import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eye,
  Grid,
  RotateCcw,
  Shuffle,
  Star,
} from 'lucide-react';
import { MCQ_CHAPTER_LIST, MCQ_ITEMS } from '../data/statsBank';
import type { AnswerKey, StudyState } from '../types';

interface QuizViewProps {
  state: StudyState;
  favoriteSet: Set<string>;
  wrongSet: Set<string>;
  onAnswer: (id: string, picked: AnswerKey, correct: AnswerKey) => void;
  onClearAnswer: (id: string) => void;
  onToggleFav: (id: string) => void;
  initialFocusId?: string | null;
  onConsumeFocus?: () => void;
}

type ScopeMode = 'all' | 'wrong' | 'fav';
type StudyMode = 'quiz' | 'recite';

export function QuizView({
  state,
  favoriteSet,
  wrongSet,
  onAnswer,
  onClearAnswer,
  onToggleFav,
  initialFocusId,
  onConsumeFocus,
}: QuizViewProps) {
  const [chapterId, setChapterId] = useState<string>('all');
  const [scope, setScope] = useState<ScopeMode>('all');
  const [mode, setMode] = useState<StudyMode>('quiz');
  const [shuffled, setShuffled] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(false);

  const pool = useMemo(() => {
    let list = MCQ_ITEMS.filter((item) => {
      if (chapterId !== 'all' && item.chapterId !== chapterId) return false;
      if (scope === 'wrong' && !wrongSet.has(item.id)) return false;
      if (scope === 'fav' && !favoriteSet.has(item.id)) return false;
      return true;
    });
    if (shuffled) {
      const copy = [...list];
      let seed = shuffleSeed;
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      list = copy;
    }
    return list;
  }, [chapterId, scope, shuffled, shuffleSeed, wrongSet, favoriteSet]);

  useEffect(() => {
    if (initialFocusId) {
      setChapterId('all');
      setScope('all');
      setShuffled(false);
      const idx = MCQ_ITEMS.findIndex((q) => q.id === initialFocusId);
      if (idx >= 0) setCurrentIndex(idx);
      onConsumeFocus?.();
    }
  }, [initialFocusId, onConsumeFocus]);

  useEffect(() => {
    if (currentIndex >= pool.length && pool.length > 0) {
      setCurrentIndex(pool.length - 1);
    }
  }, [pool.length, currentIndex]);

  const current = pool[currentIndex];
  const picked = current ? state.mcqAnswers[current.id] : undefined;
  const isRevealed = mode === 'recite' || picked !== undefined;
  const answeredInPool = pool.filter((q) => state.mcqAnswers[q.id]).length;
  const rightInPool = pool.filter((q) => state.mcqAnswers[q.id] === q.answer).length;

  return (
    <div className="stack-md">
      <div className="page-head">
        <div>
          <h1 className="page-title">单选题刷题</h1>
          <p className="page-desc tnum">
            共 {MCQ_ITEMS.length} 题（原题库缺第七章）· 当前筛选 {pool.length} 题 · 已答 {answeredInPool} / 答对 {rightInPool}
          </p>
        </div>
        <div className="segmented" style={{ width: 'auto', minWidth: 190 }}>
          <button
            type="button"
            className={`seg-btn ${mode === 'quiz' ? 'is-active' : ''}`}
            onClick={() => setMode('quiz')}
          >
            刷题模式
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === 'recite' ? 'is-active' : ''}`}
            onClick={() => setMode('recite')}
          >
            <Eye size={14} />
            背题模式
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="stack-sm">
        <div className="chip-scroll" role="tablist" aria-label="章节筛选">
          <button
            type="button"
            className={`chip ${chapterId === 'all' ? 'is-active' : ''}`}
            onClick={() => {
              setChapterId('all');
              setCurrentIndex(0);
            }}
          >
            全部章节 ({MCQ_ITEMS.length})
          </button>
          {MCQ_CHAPTER_LIST.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`chip ${chapterId === ch.id ? 'is-active' : ''}`}
              onClick={() => {
                setChapterId(ch.id);
                setCurrentIndex(0);
              }}
            >
              {ch.title.split(' ')[0]} ({ch.count})
            </button>
          ))}
        </div>

        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div className="row-wrap">
            <button
              type="button"
              className={`chip ${scope === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                setScope('all');
                setCurrentIndex(0);
              }}
            >
              全部
            </button>
            <button
              type="button"
              className={`chip ${scope === 'wrong' ? 'is-active' : ''}`}
              onClick={() => {
                setScope('wrong');
                setCurrentIndex(0);
              }}
            >
              错题本 ({state.mcqWrongIds.length})
            </button>
            <button
              type="button"
              className={`chip ${scope === 'fav' ? 'is-active' : ''}`}
              onClick={() => {
                setScope('fav');
                setCurrentIndex(0);
              }}
            >
              收藏 ({state.favorites.filter((id) => id.startsWith('Q-')).length})
            </button>
          </div>
          <div className="row-wrap">
            <button
              type="button"
              className={`btn btn-sm ${shuffled ? 'btn-outline' : 'btn-secondary'}`}
              onClick={() => {
                if (!shuffled) {
                  setShuffled(true);
                  setShuffleSeed((s) => s + 17);
                } else {
                  setShuffled(false);
                }
                setCurrentIndex(0);
              }}
            >
              <Shuffle size={14} />
              <span>{shuffled ? '已乱序' : '随机乱序'}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => setShowGrid((g) => !g)}
            >
              <Grid size={14} />
              <span>题卡</span>
            </button>
          </div>
        </div>
      </div>

      {/* Question Card or Empty */}
      {!current ? (
        <section className="card stack-sm" style={{ textAlign: 'center', padding: '36px 20px' }}>
          <div style={{ fontWeight: 700, fontSize: 'var(--text-md)' }}>当前筛选下暂无题目</div>
          <div className="muted" style={{ fontSize: 'var(--text-sm)' }}>
            {scope === 'wrong' ? '目前没有答错的题目，继续保持。' : '可以切换章节或返回全部题目。'}
          </div>
          <div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setChapterId('all');
                setScope('all');
                setCurrentIndex(0);
              }}
            >
              查看全部 86 题
            </button>
          </div>
        </section>
      ) : (
        <section className="card stack-md">
          <div className="row-between">
            <div className="row-wrap">
              <span className="badge badge-accent tnum">
                {currentIndex + 1} / {pool.length}
              </span>
              <span className="badge">{current.chapterTitle}</span>
              {wrongSet.has(current.id) && <span className="badge badge-danger">错题</span>}
            </div>
            <div className="row-wrap" style={{ gap: 4 }}>
              {picked && mode === 'quiz' && (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="重做本题"
                  onClick={() => onClearAnswer(current.id)}
                >
                  <RotateCcw size={17} />
                </button>
              )}
              <button
                type="button"
                className={`icon-btn ${favoriteSet.has(current.id) ? 'is-active' : ''}`}
                aria-label={favoriteSet.has(current.id) ? '取消收藏' : '收藏本题'}
                onClick={() => onToggleFav(current.id)}
              >
                <Star size={18} fill={favoriteSet.has(current.id) ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <p className="stem-text">
            {current.number}. {current.stem}
          </p>

          <div className="option-list">
            {current.options.map((opt) => {
              const isPicked = picked === opt.key;
              const isAnswer = current.answer === opt.key;
              let cls = 'option-btn';
              if (isRevealed) {
                if (isAnswer) cls += ' is-correct';
                else if (isPicked && !isAnswer) cls += ' is-wrong';
              }
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={cls}
                  disabled={mode === 'recite'}
                  onClick={() => onAnswer(current.id, opt.key, current.answer)}
                >
                  <span className="option-letter">{opt.key}</span>
                  <span style={{ lineHeight: 1.48 }}>{opt.text}</span>
                </button>
              );
            })}
          </div>

          {isRevealed && (
            <div className="stack-sm">
              <div className={`callout ${picked && picked !== current.answer && mode === 'quiz' ? 'callout-danger' : 'callout-success'}`}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  参考答案：{current.answer}
                  {mode === 'quiz' && picked && (
                    <span style={{ marginLeft: 8, fontWeight: 500 }}>
                      {picked === current.answer ? '（回答正确）' : `（你选了 ${picked}，已加入错题本）`}
                    </span>
                  )}
                </div>
                <div>{current.explanation}</div>
              </div>
              {current.note && (
                <div className="callout callout-warning row-wrap" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: 8 }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{current.note}</span>
                </div>
              )}
            </div>
          )}

          <div className="row-between" style={{ paddingTop: 8, borderTop: '1px solid var(--color-border)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={16} />
              <span>上一题</span>
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={currentIndex >= pool.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(pool.length - 1, i + 1))}
            >
              <span>下一题</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      )}

      {/* Jump Sheet */}
      {showGrid && pool.length > 0 && (
        <section className="card stack-sm" aria-label="题号跳转卡">
          <div className="row-between">
            <h2 className="section-title">快速跳转</h2>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowGrid(false)}>
              收起
            </button>
          </div>
          <div className="jump-grid">
            {pool.map((q, idx) => {
              const a = state.mcqAnswers[q.id];
              let cls = 'jump-cell';
              if (idx === currentIndex) cls += ' is-current';
              if (a) cls += a === q.answer ? ' is-right' : ' is-wrong';
              return (
                <button
                  key={q.id}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowGrid(false);
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
