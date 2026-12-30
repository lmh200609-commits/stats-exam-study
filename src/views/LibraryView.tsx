import { useMemo, useState } from 'react';
import { ChevronRight, Search, Trash2 } from 'lucide-react';
import {
  CALC_ITEMS,
  DESIGN_ITEMS,
  FORMULA_CARDS,
  MCQ_ITEMS,
  OPEN_ESSAY_ITEM,
  SHORT_ANSWER_ITEMS,
  TERM_ITEMS,
} from '../data/statsBank';
import type { FontScale, StudyState, ThemeMode } from '../types';

interface SearchEntry {
  id: string;
  kind: 'mcq' | 'term' | 'short' | 'design' | 'calc' | 'formula' | 'open';
  badge: string;
  title: string;
  snippet: string;
  isWrong: boolean;
  isFav: boolean;
  isUnmastered: boolean;
}

interface LibraryViewProps {
  state: StudyState;
  favoriteSet: Set<string>;
  wrongSet: Set<string>;
  onJump: (entryId: string) => void;
  onUpdatePrefs: (patch: Partial<{ theme: ThemeMode; fontScale: FontScale; defaultCloze: boolean }>) => void;
  onResetAll: () => void;
}

export function LibraryView({
  state,
  favoriteSet,
  wrongSet,
  onJump,
  onUpdatePrefs,
  onResetAll,
}: LibraryViewProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'wrong' | 'fav' | 'unmastered'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const out: SearchEntry[] = [];
    for (const q of MCQ_ITEMS) {
      out.push({
        id: q.id,
        kind: 'mcq',
        badge: '单选',
        title: `${q.chapterTitle.split(' ')[0]} · ${q.stem}`,
        snippet: `答案 ${q.answer}：${q.explanation}`,
        isWrong: wrongSet.has(q.id),
        isFav: favoriteSet.has(q.id),
        isUnmastered: state.mcqAnswers[q.id] !== q.answer,
      });
    }
    for (const t of TERM_ITEMS) {
      out.push({
        id: t.id,
        kind: 'term',
        badge: '名词',
        title: t.term,
        snippet: t.definition,
        isWrong: false,
        isFav: favoriteSet.has(t.id),
        isUnmastered: state.mastery[t.id] !== 'mastered',
      });
    }
    for (const s of SHORT_ANSWER_ITEMS) {
      out.push({
        id: s.id,
        kind: 'short',
        badge: '简答',
        title: s.question,
        snippet: s.answer,
        isWrong: false,
        isFav: favoriteSet.has(s.id),
        isUnmastered: state.mastery[s.id] !== 'mastered',
      });
    }
    for (const d of DESIGN_ITEMS) {
      out.push({
        id: d.id,
        kind: 'design',
        badge: '方案',
        title: d.title,
        snippet: d.steps.join(' → '),
        isWrong: false,
        isFav: favoriteSet.has(d.id),
        isUnmastered: state.mastery[d.id] !== 'mastered',
      });
    }
    for (const c of CALC_ITEMS) {
      out.push({
        id: c.id,
        kind: 'calc',
        badge: c.category === 'calc' ? '计算' : '分析',
        title: c.title,
        snippet: c.finalAnswer,
        isWrong: false,
        isFav: favoriteSet.has(c.id),
        isUnmastered: state.mastery[c.id] !== 'mastered' && !state.calcPassedIds.includes(c.id),
      });
    }
    for (const f of FORMULA_CARDS) {
      out.push({
        id: f.id,
        kind: 'formula',
        badge: '公式',
        title: f.title,
        snippet: f.condition ?? f.category,
        isWrong: false,
        isFav: favoriteSet.has(f.id),
        isUnmastered: false,
      });
    }
    out.push({
      id: OPEN_ESSAY_ITEM.id,
      kind: 'open',
      badge: '开放',
      title: OPEN_ESSAY_ITEM.title,
      snippet: OPEN_ESSAY_ITEM.scoringPoints.join('；'),
      isWrong: false,
      isFav: favoriteSet.has(OPEN_ESSAY_ITEM.id),
      isUnmastered: state.mastery[OPEN_ESSAY_ITEM.id] !== 'mastered',
    });
    return out;
  }, [state.mcqAnswers, state.mastery, state.calcPassedIds, favoriteSet, wrongSet]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (filter === 'wrong' && !e.isWrong) return false;
      if (filter === 'fav' && !e.isFav) return false;
      if (filter === 'unmastered' && !e.isUnmastered) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.snippet.toLowerCase().includes(q) ||
        e.badge.toLowerCase().includes(q)
      );
    });
  }, [allEntries, query, filter]);

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <h1 className="page-title">题库与设置</h1>
          <p className="page-desc">全局检索全部 137 条复习内容，管理错题本、收藏与显示偏好</p>
        </div>
      </div>

      {/* Search & Filter */}
      <section className="card stack-md">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="search"
            className="text-input"
            placeholder="搜索关键词（如：标准差、抽样误差、置信区间、建筑业...）"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="chip-scroll">
          <button type="button" className={`chip ${filter === 'all' ? 'is-active' : ''}`} onClick={() => setFilter('all')}>
            全部 ({allEntries.length})
          </button>
          <button type="button" className={`chip ${filter === 'wrong' ? 'is-active' : ''}`} onClick={() => setFilter('wrong')}>
            错题本 ({state.mcqWrongIds.length})
          </button>
          <button type="button" className={`chip ${filter === 'fav' ? 'is-active' : ''}`} onClick={() => setFilter('fav')}>
            收藏 ({state.favorites.length})
          </button>
          <button
            type="button"
            className={`chip ${filter === 'unmastered' ? 'is-active' : ''}`}
            onClick={() => setFilter('unmastered')}
          >
            未掌握
          </button>
        </div>

        <div className="stack-sm">
          {filtered.length === 0 ? (
            <div className="card-subtle muted" style={{ textAlign: 'center', fontSize: 'var(--text-sm)' }}>
              没有找到匹配的考点，换个关键词试试。
            </div>
          ) : (
            filtered.slice(0, 40).map((e) => (
              <button
                key={e.id}
                type="button"
                className="card-subtle"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  textAlign: 'left',
                  width: '100%',
                }}
                onClick={() => onJump(e.id)}
              >
                <div className="stack-sm" style={{ gap: 3, minWidth: 0, flex: 1 }}>
                  <div className="row-wrap" style={{ gap: 6 }}>
                    <span className={`badge ${e.isWrong ? 'badge-danger' : e.isFav ? 'badge-warning' : 'badge-accent'}`}>
                      {e.badge}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>
                      {e.title}
                    </span>
                  </div>
                  <div className="subtle" style={{ fontSize: 'var(--text-xs)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {e.snippet}
                  </div>
                </div>
                <ChevronRight size={16} style={{ flexShrink: 0, color: 'var(--color-ink-3)' }} />
              </button>
            ))
          )}
          {filtered.length > 40 && (
            <div className="subtle" style={{ textAlign: 'center', fontSize: 'var(--text-xs)' }}>
              已显示前 40 条（共 {filtered.length} 条），输入关键词可进一步缩小范围。
            </div>
          )}
        </div>
      </section>

      {/* Preferences */}
      <section className="card stack-md">
        <h2 className="section-title">阅读与复习设置</h2>

        <div className="stack-sm">
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>外观主题</div>
          <div className="segmented">
            {([
              ['system', '跟随系统'],
              ['light', '浅色纸面'],
              ['dark', '深色护眼'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`seg-btn ${state.prefs.theme === val ? 'is-active' : ''}`}
                onClick={() => onUpdatePrefs({ theme: val })}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="stack-sm">
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>正文字号</div>
          <div className="segmented">
            {([
              ['standard', '标准字号'],
              ['large', '大号阅读'],
            ] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className={`seg-btn ${state.prefs.fontScale === val ? 'is-active' : ''}`}
                onClick={() => onUpdatePrefs({ fontScale: val })}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <label
          className="card-subtle row-between"
          style={{ cursor: 'pointer', fontSize: 'var(--text-sm)' }}
        >
          <span>背诵页默认开启关键词挖空遮盖</span>
          <input
            type="checkbox"
            checked={state.prefs.defaultCloze}
            onChange={(e) => onUpdatePrefs({ defaultCloze: e.target.checked })}
            style={{ width: 18, height: 18, accentColor: 'var(--color-accent)' }}
          />
        </label>

        <div className="row-between" style={{ paddingTop: 10, borderTop: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
          <div className="subtle" style={{ fontSize: 'var(--text-xs)' }}>
            所有答题与背诵记录保存在当前设备浏览器本地（无需登录）。
          </div>
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={14} />
              <span>清空本地进度</span>
            </button>
          ) : (
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
              >
                确认清空
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setConfirmReset(false)}
              >
                取消
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
