import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, RotateCw } from 'lucide-react';
import { ClozeBlock } from '../components/ClozeBlock';
import { MasteryBar } from '../components/MasteryBar';
import { DESIGN_ITEMS, OPEN_ESSAY_ITEM, SHORT_ANSWER_ITEMS, TERM_ITEMS } from '../data/statsBank';
import type { MasteryLevel, ReciteSubTab, StudyState } from '../types';

interface ReciteViewProps {
  subTab: ReciteSubTab;
  onChangeSubTab: (t: ReciteSubTab) => void;
  state: StudyState;
  favoriteSet: Set<string>;
  onRate: (id: string, level: MasteryLevel) => void;
  onToggleFav: (id: string) => void;
  onChangeDraft: (text: string) => void;
  focusId?: string | null;
  onConsumeFocus?: () => void;
}

export function ReciteView({
  subTab,
  onChangeSubTab,
  state,
  favoriteSet,
  onRate,
  onToggleFav,
  onChangeDraft,
  focusId,
  onConsumeFocus,
}: ReciteViewProps) {
  const [termIdx, setTermIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [clozeOn, setClozeOn] = useState(state.prefs.defaultCloze);
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [essayCloze, setEssayCloze] = useState(state.prefs.defaultCloze);
  const [checkedPoints, setCheckedPoints] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setClozeOn(state.prefs.defaultCloze);
    setEssayCloze(state.prefs.defaultCloze);
  }, [state.prefs.defaultCloze]);

  useEffect(() => {
    if (!focusId) return;
    if (focusId.startsWith('T-')) {
      onChangeSubTab('terms');
      const idx = TERM_ITEMS.findIndex((t) => t.id === focusId);
      if (idx >= 0) {
        setTermIdx(idx);
        setFlipped(true);
      }
    } else if (focusId.startsWith('S-')) {
      onChangeSubTab('shorts');
      setTimeout(() => {
        document.getElementById(focusId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    } else if (focusId.startsWith('D-') || focusId.startsWith('O-')) {
      onChangeSubTab('designOpen');
    }
    onConsumeFocus?.();
  }, [focusId, onChangeSubTab, onConsumeFocus]);

  const activeTerm = TERM_ITEMS[termIdx];

  return (
    <div className="stack-md">
      <div className="page-head">
        <div>
          <h1 className="page-title">速记背诵区</h1>
          <p className="page-desc">点击虚线遮盖词即可查看关键词，支持三档掌握度自评</p>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${clozeOn ? 'btn-outline' : 'btn-secondary'}`}
          onClick={() => {
            const next = !clozeOn;
            setClozeOn(next);
            setEssayCloze(next);
          }}
        >
          {clozeOn ? <EyeOff size={15} /> : <Eye size={15} />}
          <span>{clozeOn ? '挖空遮盖：开' : '挖空遮盖：关'}</span>
        </button>
      </div>

      <div className="segmented" role="tablist" aria-label="速记子模块">
        <button
          type="button"
          className={`seg-btn ${subTab === 'terms' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('terms')}
        >
          名词闪卡 ({TERM_ITEMS.length})
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'shorts' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('shorts')}
        >
          简答精背 ({SHORT_ANSWER_ITEMS.length})
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'designOpen' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('designOpen')}
        >
          方案与开放 (3)
        </button>
      </div>

      {/* Terms 3D Flashcards */}
      {subTab === 'terms' && (
        <div className="stack-md">
          <div className="flip-scene">
            <div
              className={`flip-card ${flipped ? 'is-flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              aria-label={flipped ? '点击翻回正面' : '点击翻转查看释义'}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              <div className="flip-face">
                <div className="row-between">
                  <span className="badge badge-accent tnum">
                    名词 {activeTerm.number} / {TERM_ITEMS.length}
                  </span>
                  <span className="subtle" style={{ fontSize: 'var(--text-xs)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <RotateCw size={13} /> 点击翻面
                  </span>
                </div>
                <h2 className="flip-term-title">{activeTerm.term}</h2>
                <p className="subtle" style={{ textAlign: 'center', fontSize: 'var(--text-sm)', margin: 0 }}>
                  先在脑中复述核心关键词，再翻转核对
                </p>
              </div>
              <div className="flip-face flip-face-back">
                <div className="row-between">
                  <span className="badge badge-accent">{activeTerm.term}</span>
                  <span className="subtle" style={{ fontSize: 'var(--text-xs)' }}>点击空白翻回</span>
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 'var(--text-md)', lineHeight: 1.75 }}>
                  <ClozeBlock
                    key={`${activeTerm.id}-${clozeOn}`}
                    id={activeTerm.id}
                    text={activeTerm.definition}
                    keywords={activeTerm.clozeKeywords}
                    active={clozeOn}
                  />
                </p>
              </div>
            </div>
          </div>

          <section className="card stack-sm">
            <MasteryBar
              level={state.mastery[activeTerm.id]}
              isFavorite={favoriteSet.has(activeTerm.id)}
              onRate={(lv) => onRate(activeTerm.id, lv)}
              onToggleFav={() => onToggleFav(activeTerm.id)}
            />
            <div className="row-between">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={termIdx === 0}
                onClick={() => {
                  setTermIdx((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
              >
                <ChevronLeft size={16} />
                <span>上一个</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={termIdx >= TERM_ITEMS.length - 1}
                onClick={() => {
                  setTermIdx((i) => Math.min(TERM_ITEMS.length - 1, i + 1));
                  setFlipped(false);
                }}
              >
                <span>下一个</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </section>

          <section className="card stack-sm">
            <h3 className="section-title">全部名词快速跳转</h3>
            <div className="row-wrap">
              {TERM_ITEMS.map((t, idx) => {
                const lv = state.mastery[t.id];
                let cls = 'chip';
                if (idx === termIdx) cls += ' is-active';
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={cls}
                    style={
                      idx !== termIdx && lv === 'mastered'
                        ? { borderColor: 'var(--color-success)', color: 'var(--color-success)' }
                        : idx !== termIdx && lv === 'hard'
                          ? { borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }
                          : undefined
                    }
                    onClick={() => {
                      setTermIdx(idx);
                      setFlipped(false);
                    }}
                  >
                    {t.number}. {t.term.replace(/（.*）/, '')}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Short Answers */}
      {subTab === 'shorts' && (
        <div className="stack-md">
          {SHORT_ANSWER_ITEMS.map((s) => (
            <article key={s.id} id={s.id} className="card stack-sm">
              <div className="row-between">
                <span className="badge badge-blue tnum">简答 {s.number}</span>
                {state.mastery[s.id] === 'mastered' && <span className="badge badge-success">已牢记</span>}
              </div>
              <h2 className="stem-text">{s.question}</h2>
              <div className="card-subtle" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.75 }}>
                <ClozeBlock
                  key={`${s.id}-${clozeOn}`}
                  id={s.id}
                  text={s.answer}
                  keywords={s.clozeKeywords}
                  active={clozeOn}
                />
              </div>
              <div className="stack-sm">
                <div className="subtle" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                  考场踩分要点
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 'var(--text-sm)', color: 'var(--color-ink-2)', lineHeight: 1.6 }}>
                  {s.keyPoints.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
              </div>
              <MasteryBar
                level={state.mastery[s.id]}
                isFavorite={favoriteSet.has(s.id)}
                onRate={(lv) => onRate(s.id, lv)}
                onToggleFav={() => onToggleFav(s.id)}
              />
            </article>
          ))}
        </div>
      )}

      {/* Design Schemes & Open Essay */}
      {subTab === 'designOpen' && (
        <div className="stack-md">
          {DESIGN_ITEMS.map((d) => {
            const allShown = d.steps.every((_, i) => revealedSteps[`${d.id}-${i}`]);
            return (
              <article key={d.id} id={d.id} className="card stack-sm">
                <div className="row-between" style={{ flexWrap: 'wrap' }}>
                  <span className="badge badge-accent">方案设计 {d.number} · 共 10 分</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => {
                      const patch: Record<string, boolean> = {};
                      d.steps.forEach((_, i) => {
                        patch[`${d.id}-${i}`] = !allShown;
                      });
                      setRevealedSteps((prev) => ({ ...prev, ...patch }));
                    }}
                  >
                    {allShown ? '全部隐藏自测' : '全部显示答案'}
                  </button>
                </div>
                <h2 className="stem-text">{d.title}</h2>
                <p className="muted" style={{ margin: 0, fontSize: 'var(--text-sm)' }}>
                  {d.prompt}
                </p>
                <div className="stack-sm">
                  {d.steps.map((step, i) => {
                    const key = `${d.id}-${i}`;
                    const open = allShown || !clozeOn || !!revealedSteps[key];
                    return (
                      <div key={key} className="step-row">
                        <span className="step-num tnum">{i + 1}</span>
                        <button
                          type="button"
                          className="step-slot"
                          onClick={() => setRevealedSteps((prev) => ({ ...prev, [key]: !prev[key] }))}
                        >
                          {open ? (
                            <span style={{ fontWeight: 600 }}>{step}</span>
                          ) : (
                            <span className="step-hidden">点击显示第 {i + 1} 步</span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
                <div className="callout callout-accent" style={{ fontSize: 'var(--text-xs)' }}>
                  {d.tip}
                </div>
                <MasteryBar
                  level={state.mastery[d.id]}
                  isFavorite={favoriteSet.has(d.id)}
                  onRate={(lv) => onRate(d.id, lv)}
                  onToggleFav={() => onToggleFav(d.id)}
                />
              </article>
            );
          })}

          {/* Open Essay with Inline Dual-Axis SVG Chart */}
          <article id={OPEN_ESSAY_ITEM.id} className="card stack-md">
            <div className="row-between">
              <span className="badge badge-warning">开放题 · 10 分</span>
              <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
                要求 ≥ 200 字
              </span>
            </div>
            <h2 className="stem-text">{OPEN_ESSAY_ITEM.title}</h2>
            <p className="muted" style={{ margin: 0, fontSize: 'var(--text-sm)' }}>
              {OPEN_ESSAY_ITEM.prompt}
            </p>

            <ConstructionChart years={OPEN_ESSAY_ITEM.years} />

            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>年份</th>
                    <th>增加值（亿元）</th>
                    <th>比上年增长（%）</th>
                  </tr>
                </thead>
                <tbody>
                  {OPEN_ESSAY_ITEM.years.map((y) => (
                    <tr key={y.year}>
                      <td>{y.year}</td>
                      <td>{y.value}</td>
                      <td>{y.growth.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="stack-sm">
              <div className="row-between">
                <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>踩分检查清单</span>
                <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
                  已勾 {Object.values(checkedPoints).filter(Boolean).length}/{OPEN_ESSAY_ITEM.scoringPoints.length}
                </span>
              </div>
              {OPEN_ESSAY_ITEM.scoringPoints.map((pt, i) => (
                <label
                  key={i}
                  className="card-subtle"
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', fontSize: 'var(--text-sm)' }}
                >
                  <input
                    type="checkbox"
                    checked={!!checkedPoints[i]}
                    onChange={() => setCheckedPoints((prev) => ({ ...prev, [i]: !prev[i] }))}
                    style={{ marginTop: 4, width: 16, height: 16, accentColor: 'var(--color-accent)' }}
                  />
                  <span>{pt}</span>
                </label>
              ))}
            </div>

            <div className="stack-sm">
              <div className="row-between">
                <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>参考范文（约 250 字）</span>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => setEssayCloze((v) => !v)}
                >
                  {essayCloze ? '显示全文' : '开启挖空'}
                </button>
              </div>
              <div className="card-subtle" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8 }}>
                <ClozeBlock
                  key={`essay-${essayCloze}`}
                  id={OPEN_ESSAY_ITEM.id}
                  text={OPEN_ESSAY_ITEM.referenceAnswer}
                  keywords={OPEN_ESSAY_ITEM.clozeKeywords}
                  active={essayCloze}
                />
              </div>
            </div>

            <div className="stack-sm">
              <div className="row-between">
                <label htmlFor="essay-draft" style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                  考场默写练习区（自动保存）
                </label>
                <span
                  className={`badge tnum ${state.essayDraft.length >= 200 ? 'badge-success' : ''}`}
                >
                  {state.essayDraft.length} / 200 字
                </span>
              </div>
              <textarea
                id="essay-draft"
                className="text-area"
                placeholder="试着用统计语言独立写一遍：先交代总量趋势与增量，再分年描述增速波动与极值，最后结合宏观因素总结..."
                value={state.essayDraft}
                onChange={(e) => onChangeDraft(e.target.value)}
              />
            </div>

            <MasteryBar
              level={state.mastery[OPEN_ESSAY_ITEM.id]}
              isFavorite={favoriteSet.has(OPEN_ESSAY_ITEM.id)}
              onRate={(lv) => onRate(OPEN_ESSAY_ITEM.id, lv)}
              onToggleFav={() => onToggleFav(OPEN_ESSAY_ITEM.id)}
            />
          </article>
        </div>
      )}
    </div>
  );
}

function ConstructionChart({ years }: { years: { year: string; value: number; growth: number }[] }) {
  const w = 520;
  const h = 220;
  const padL = 48;
  const padR = 38;
  const padT = 28;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxVal = 100000;
  const maxGrowth = 12;

  const step = plotW / years.length;
  const linePts = years.map((y, i) => {
    const cx = padL + step * i + step / 2;
    const cy = padT + plotH * (1 - y.growth / maxGrowth);
    return { cx, cy, ...y };
  });

  const polyline = linePts.map((p) => `${p.cx},${p.cy}`).join(' ');

  return (
    <div className="table-scroll" style={{ padding: '8px 6px' }}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: '100%', minWidth: 320, maxHeight: 240, display: 'block' }}
        role="img"
        aria-label="2018至2022年我国建筑业增加值与增长率双轴图"
      >
        {[0, 25000, 50000, 75000, 100000].map((v) => {
          const y = padT + plotH * (1 - v / maxVal);
          return (
            <g key={v}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="var(--color-border)" strokeDasharray="3 3" />
              <text x={padL - 6} y={y + 3} fontSize="10" textAnchor="end" fill="var(--color-ink-3)">
                {v === 0 ? '0' : `${v / 10000}万`}
              </text>
            </g>
          );
        })}

        {[0, 3, 6, 9, 12].map((g) => {
          const y = padT + plotH * (1 - g / maxGrowth);
          return (
            <text key={g} x={w - padR + 6} y={y + 3} fontSize="10" textAnchor="start" fill="var(--color-ink-3)">
              {g}%
            </text>
          );
        })}

        {linePts.map((p) => {
          const barW = 36;
          const barH = (p.value / maxVal) * plotH;
          const bx = p.cx - barW / 2;
          const by = padT + plotH - barH;
          return (
            <g key={p.year}>
              <rect x={bx} y={by} width={barW} height={barH} rx="5" fill="var(--color-accent)" opacity="0.86" />
              <text x={p.cx} y={by - 5} fontSize="10" textAnchor="middle" fill="var(--color-ink)" fontWeight="600">
                {p.value}
              </text>
              <text x={p.cx} y={h - 12} fontSize="11" textAnchor="middle" fill="var(--color-ink-2)" fontWeight="600">
                {p.year}
              </text>
            </g>
          );
        })}

        <polyline fill="none" stroke="var(--color-warning)" strokeWidth="2.5" points={polyline} />
        {linePts.map((p) => (
          <g key={`g-${p.year}`}>
            <circle cx={p.cx} cy={p.cy} r="4.5" fill="var(--color-surface)" stroke="var(--color-warning)" strokeWidth="2.5" />
            <rect x={p.cx - 16} y={p.cy + 7} width="32" height="14" rx="4" fill="var(--color-surface)" opacity="0.92" />
            <text x={p.cx} y={p.cy + 17} fontSize="9.5" textAnchor="middle" fill="var(--color-warning)" fontWeight="700">
              {p.growth}%
            </text>
          </g>
        ))}

        <g transform={`translate(${padL}, 12)`}>
          <rect width="10" height="10" rx="2" fill="var(--color-accent)" opacity="0.82" />
          <text x="14" y="9" fontSize="10" fill="var(--color-ink-2)">建筑业增加值（亿元）</text>
          <line x1="128" y1="5" x2="146" y2="5" stroke="var(--color-warning)" strokeWidth="2.5" />
          <circle cx="137" cy="5" r="3" fill="var(--color-warning)" />
          <text x="150" y="9" fontSize="10" fill="var(--color-ink-2)">比上年增长（%）</text>
        </g>
      </svg>
    </div>
  );
}
