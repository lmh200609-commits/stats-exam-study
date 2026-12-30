import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import {
  CALC_ITEMS,
  DESIGN_ITEMS,
  MCQ_ITEMS,
  OPEN_ESSAY_ITEM,
  SHORT_ANSWER_ITEMS,
} from '../data/statsBank';
import type { AnswerKey } from '../types';

interface MockExamModalProps {
  mode: 'quick10' | 'full100';
  onClose: () => void;
  onFinish: (score: number, maxScore: number) => void;
}

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function MockExamModal({ mode, onClose, onFinish }: MockExamModalProps) {
  const paper = useMemo(() => {
    const mcqs = pickRandom(MCQ_ITEMS, 10);
    if (mode === 'quick10') {
      return { mcqs, design: null, shorts: [], calcs: [], analysis: null, open: null };
    }
    const design = pickRandom(DESIGN_ITEMS, 1)[0];
    const shorts = pickRandom(SHORT_ANSWER_ITEMS, 4);
    const calcs = pickRandom(
      CALC_ITEMS.filter((c) => c.category === 'calc'),
      2
    );
    const analysis = CALC_ITEMS.find((c) => c.category === 'analysis') ?? null;
    return { mcqs, design, shorts, calcs, analysis, open: OPEN_ESSAY_ITEM };
  }, [mode]);

  const [mcqPicks, setMcqPicks] = useState<Record<string, AnswerKey>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const mcqScore = paper.mcqs.filter((q) => mcqPicks[q.id] === q.answer).length;
  const selfTotal = Object.values(selfScores).reduce((sum, v) => sum + v, 0);
  const totalScore = mode === 'quick10' ? mcqScore : mcqScore + selfTotal;
  const maxScore = mode === 'quick10' ? 10 : 100;

  const handleSubmit = () => {
    setSubmitted(true);
    onFinish(totalScore, maxScore);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={mode === 'quick10' ? '10分选择速测' : '100分全真抽卷'}>
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-md)' }}>
              {mode === 'quick10' ? '10 分选择速测（随机 10 题）' : '100 分全真抽卷模拟'}
            </div>
            <div className="subtle" style={{ fontSize: 'var(--text-xs)' }}>
              {mode === 'quick10'
                ? '提交后自动判分并显示解析'
                : '选择自动判分，大题对照答案自评得分'}
            </div>
          </div>
          <button type="button" className="icon-btn" aria-label="关闭模拟卷" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body stack-md">
          {submitted && (
            <div className="callout callout-accent row-between">
              <div>
                <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)' }} className="tnum">
                  本卷得分：{totalScore} / {maxScore} 分
                </div>
                <div className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                  选择题得分 {mcqScore} / 10
                  {mode === 'full100' ? `，主观与计算自评 ${selfTotal} / 90` : ''}（已记入总览测验记录）
                </div>
              </div>
              <button type="button" className="btn btn-sm btn-primary" onClick={onClose}>
                完成
              </button>
            </div>
          )}

          {/* Section 1: MCQs */}
          <div className="stack-sm">
            <h3 className="section-title">一、单项选择题（每题 1 分，共 10 分）</h3>
            {paper.mcqs.map((q, idx) => {
              const pick = mcqPicks[q.id];
              return (
                <div key={q.id} className="card stack-sm" style={{ padding: 14 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>
                    {idx + 1}. {q.stem}
                  </div>
                  <div className="option-list" style={{ gap: 6 }}>
                    {q.options.map((opt) => {
                      let cls = 'option-btn';
                      if (submitted) {
                        if (opt.key === q.answer) cls += ' is-correct';
                        else if (pick === opt.key) cls += ' is-wrong';
                      } else if (pick === opt.key) {
                        cls += ' is-correct';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          className={cls}
                          style={{ minHeight: 40, padding: '8px 12px', fontSize: 'var(--text-sm)' }}
                          disabled={submitted}
                          onClick={() => setMcqPicks((p) => ({ ...p, [q.id]: opt.key }))}
                        >
                          <span className="option-letter" style={{ width: 22, height: 22 }}>
                            {opt.key}
                          </span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="subtle" style={{ fontSize: 'var(--text-xs)' }}>
                      答案 {q.answer}：{q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {mode === 'full100' && paper.design && (
            <>
              <SelfScoreBlock
                title={`二、方案设计题（10 分）：${paper.design.title}`}
                answer={paper.design.steps.map((s, i) => `${i + 1}. ${s}`).join('；')}
                max={10}
                value={selfScores.design ?? 0}
                onChange={(v) => setSelfScores((p) => ({ ...p, design: v }))}
                submitted={submitted}
              />

              <div className="stack-sm">
                <h3 className="section-title">三、简答题（每题 5 分，共 20 分）</h3>
                {paper.shorts.map((s, i) => (
                  <SelfScoreBlock
                    key={s.id}
                    title={`${i + 1}. ${s.question}`}
                    answer={s.answer}
                    max={5}
                    value={selfScores[s.id] ?? 0}
                    onChange={(v) => setSelfScores((p) => ({ ...p, [s.id]: v }))}
                    submitted={submitted}
                  />
                ))}
              </div>

              <div className="stack-sm">
                <h3 className="section-title">四、计算题（每题 15 分，共 30 分）</h3>
                {paper.calcs.map((c, i) => (
                  <SelfScoreBlock
                    key={c.id}
                    title={`${i + 1}. ${c.title}：${c.prompt}`}
                    answer={c.finalAnswer}
                    max={15}
                    value={selfScores[c.id] ?? 0}
                    onChange={(v) => setSelfScores((p) => ({ ...p, [c.id]: v }))}
                    submitted={submitted}
                  />
                ))}
              </div>

              {paper.analysis && (
                <SelfScoreBlock
                  title={`五、分析题（20 分）：${paper.analysis.title}`}
                  answer={paper.analysis.finalAnswer}
                  max={20}
                  value={selfScores.analysis ?? 0}
                  onChange={(v) => setSelfScores((p) => ({ ...p, analysis: v }))}
                  submitted={submitted}
                />
              )}

              {paper.open && (
                <SelfScoreBlock
                  title={`六、开放题（10 分）：${paper.open.title}`}
                  answer={paper.open.scoringPoints.join('；')}
                  max={10}
                  value={selfScores.open ?? 0}
                  onChange={(v) => setSelfScores((p) => ({ ...p, open: v }))}
                  submitted={submitted}
                />
              )}
            </>
          )}
        </div>

        <div className="modal-foot">
          <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
            选择已答 {Object.keys(mcqPicks).length}/10
          </span>
          {!submitted ? (
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              交卷评分
            </button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              关闭返回
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SelfScoreBlock({
  title,
  answer,
  max,
  value,
  onChange,
  submitted,
}: {
  title: string;
  answer: string;
  max: number;
  value: number;
  onChange: (v: number) => void;
  submitted: boolean;
}) {
  const [reveal, setReveal] = useState(false);
  return (
    <div className="card stack-sm" style={{ padding: 14 }}>
      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{title}</div>
      <div className="row-between" style={{ flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-sm btn-secondary" onClick={() => setReveal((r) => !r)}>
          {reveal || submitted ? '收起参考要点' : '核对参考要点'}
        </button>
        <div className="row-wrap" style={{ gap: 6, fontSize: 'var(--text-xs)' }}>
          <span className="subtle">自评得分：</span>
          {[0, Math.round(max * 0.5), Math.round(max * 0.8), max].map((v, i, arr) =>
            arr.indexOf(v) === i ? (
              <button
                key={v}
                type="button"
                className={`chip tnum ${value === v ? 'is-active' : ''}`}
                style={{ minHeight: 30, padding: '0 9px', fontSize: 'var(--text-xs)' }}
                onClick={() => onChange(v)}
              >
                {v}分
              </button>
            ) : null
          )}
        </div>
      </div>
      {(reveal || submitted) && (
        <div className="callout" style={{ fontSize: 'var(--text-xs)' }}>
          {answer}
        </div>
      )}
    </div>
  );
}
