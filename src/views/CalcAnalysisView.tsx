import { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Shuffle } from 'lucide-react';
import { MasteryBar } from '../components/MasteryBar';
import { MathFormula } from '../components/MathFormula';
import { CALC_ITEMS, CORRELATION_LEVELS, FORMULA_CARDS } from '../data/statsBank';
import type { CalcItem, CalcSubTab, MasteryLevel, StudyState } from '../types';

interface CalcAnalysisViewProps {
  subTab: CalcSubTab;
  onChangeSubTab: (t: CalcSubTab) => void;
  state: StudyState;
  favoriteSet: Set<string>;
  onRate: (id: string, level: MasteryLevel) => void;
  onToggleFav: (id: string) => void;
  onPassCalc: (id: string) => void;
  focusId?: string | null;
  onConsumeFocus?: () => void;
}

function classifyR(val: number): string {
  const a = Math.abs(val);
  if (a === 0) return '无线性相关';
  if (a === 1) return '完全相关';
  if (a <= 0.3) return '极低度相关';
  if (a <= 0.5) return '低度相关';
  if (a <= 0.8) return '中度相关';
  return '高度相关';
}

export function CalcAnalysisView({
  subTab,
  onChangeSubTab,
  state,
  favoriteSet,
  onRate,
  onToggleFav,
  onPassCalc,
  focusId,
  onConsumeFocus,
}: CalcAnalysisViewProps) {
  const workshopItems = CALC_ITEMS.filter((c) => c.category === 'calc');
  const analysisItem = CALC_ITEMS.find((c) => c.category === 'analysis')!;

  useEffect(() => {
    if (!focusId) return;
    if (focusId.startsWith('F-')) {
      onChangeSubTab('formulas');
    } else if (focusId.startsWith('A-')) {
      onChangeSubTab('regression');
    } else if (focusId.startsWith('C-')) {
      onChangeSubTab('workshop');
      setTimeout(() => {
        document.getElementById(focusId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
    onConsumeFocus?.();
  }, [focusId, onChangeSubTab, onConsumeFocus]);

  return (
    <div className="stack-md">
      <div className="page-head">
        <div>
          <h1 className="page-title">计算与公式工坊</h1>
          <p className="page-desc">完全依据 PPTX 公式体系与原题打造，支持验算核对与辅助列切换</p>
        </div>
      </div>

      <div className="segmented" role="tablist" aria-label="计算模块">
        <button
          type="button"
          className={`seg-btn ${subTab === 'workshop' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('workshop')}
        >
          计算工坊 (6)
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'regression' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('regression')}
        >
          回归与指数
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'formulas' ? 'is-active' : ''}`}
          onClick={() => onChangeSubTab('formulas')}
        >
          公式速查 (10)
        </button>
      </div>

      {subTab === 'workshop' && (
        <div className="stack-md">
          {workshopItems.map((item) => (
            <CalcWorkshopCard
              key={item.id}
              item={item}
              passed={state.calcPassedIds.includes(item.id)}
              level={state.mastery[item.id]}
              isFavorite={favoriteSet.has(item.id)}
              onRate={(lv) => onRate(item.id, lv)}
              onToggleFav={() => onToggleFav(item.id)}
              onPass={() => onPassCalc(item.id)}
            />
          ))}
        </div>
      )}

      {subTab === 'regression' && (
        <div className="stack-md">
          <CorrelationLab />
          <CalcWorkshopCard
            item={analysisItem}
            passed={state.calcPassedIds.includes(analysisItem.id)}
            level={state.mastery[analysisItem.id]}
            isFavorite={favoriteSet.has(analysisItem.id)}
            onRate={(lv) => onRate(analysisItem.id, lv)}
            onToggleFav={() => onToggleFav(analysisItem.id)}
            onPass={() => onPassCalc(analysisItem.id)}
          />
          <IndexTemplateGenerator />
        </div>
      )}

      {subTab === 'formulas' && (
        <div className="formula-grid">
          {FORMULA_CARDS.map((f) => (
            <article key={f.id} className="card stack-sm">
              <div className="row-between">
                <span className="badge badge-accent">{f.category}</span>
                <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
                  {f.id}
                </span>
              </div>
              <h2 className="section-title" style={{ fontSize: 'var(--text-base)' }}>
                {f.title}
              </h2>
              <div className="card-subtle">
                <MathFormula latex={f.latex} display />
              </div>
              {f.condition && (
                <div className="muted" style={{ fontSize: 'var(--text-xs)', lineHeight: 1.55 }}>
                  {f.condition}
                </div>
              )}
              {f.note && (
                <div className="callout callout-accent" style={{ padding: '7px 10px', fontSize: 'var(--text-xs)' }}>
                  {f.note}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

interface CalcWorkshopCardProps {
  item: CalcItem;
  passed: boolean;
  level?: MasteryLevel;
  isFavorite: boolean;
  onRate: (lv: MasteryLevel) => void;
  onToggleFav: () => void;
  onPass: () => void;
}

function CalcWorkshopCard({
  item,
  passed,
  level,
  isFavorite,
  onRate,
  onToggleFav,
  onPass,
}: CalcWorkshopCardProps) {
  const [showHelper, setShowHelper] = useState(false);
  const [showFormula, setShowFormula] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const checkResult = (fId: string) => {
    const f = item.fields.find((x) => x.id === fId);
    if (!f) return null;
    const raw = (values[fId] ?? '').trim();
    if (!raw) return false;
    if (f.kind === 'choice') return raw === f.expectedChoice;
    const num = Number(raw);
    if (Number.isNaN(num) || f.expected === undefined) return false;
    return Math.abs(num - f.expected) <= (f.tolerance ?? 0.05);
  };

  const handleCheck = () => {
    setChecked(true);
    const allOk = item.fields.every((f) => checkResult(f.id) === true);
    if (allOk) {
      onPass();
      setShowSteps(true);
    }
  };

  const activeHeaders = showHelper && item.helperHeaders ? item.helperHeaders : item.rawHeaders;
  const activeRows = showHelper && item.helperRows ? item.helperRows : item.rawRows;

  return (
    <article id={item.id} className="card stack-md">
      <div className="row-between" style={{ flexWrap: 'wrap' }}>
        <div className="row-wrap">
          <span className="badge badge-blue">
            {item.category === 'calc' ? `计算 ${item.number}` : '分析例题'}
          </span>
          <span className="badge">{item.source}</span>
          {passed && <span className="badge badge-success">验算通过</span>}
        </div>
        {item.helperHeaders && (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => setShowHelper((h) => !h)}
          >
            {showHelper ? '仅看原题表' : '显示辅助计算列'}
          </button>
        )}
      </div>

      <div className="stack-sm">
        <h2 className="stem-text">{item.title}</h2>
        <p className="muted" style={{ margin: 0, fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
          {item.prompt}
        </p>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {activeHeaders.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeRows.map((row, ri) => {
              const isTotal = row[0].startsWith('合计');
              return (
                <tr key={ri} className={isTotal ? 'is-total' : undefined}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {showHelper && item.helperNote && (
        <div className="subtle" style={{ fontSize: 'var(--text-xs)' }}>
          注：{item.helperNote}
        </div>
      )}

      {/* Interactive Check Fields */}
      <div className="card-subtle stack-sm">
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>填入你的计算结果自检</div>
        <div className="field-grid">
          {item.fields.map((f) => {
            const status = checked ? checkResult(f.id) : null;
            return (
              <label key={f.id} className="field-label">
                <span>
                  {f.label}
                  {f.unit ? `（${f.unit}）` : ''}
                </span>
                {f.kind === 'choice' ? (
                  <select
                    className={`select-input ${status === true ? 'is-correct' : status === false ? 'is-wrong' : ''}`}
                    value={values[f.id] ?? ''}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, [f.id]: e.target.value }));
                      setChecked(false);
                    }}
                  >
                    <option value="">{f.placeholder}</option>
                    {f.choices?.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    inputMode="decimal"
                    className={`text-input tnum ${status === true ? 'is-correct' : status === false ? 'is-wrong' : ''}`}
                    placeholder={f.placeholder}
                    value={values[f.id] ?? ''}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, [f.id]: e.target.value }));
                      setChecked(false);
                    }}
                  />
                )}
              </label>
            );
          })}
        </div>
        <div className="row-wrap" style={{ marginTop: 4 }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleCheck}>
            核对结果
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowFormula((v) => !v)}
          >
            {showFormula ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            <span>公式提示</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowSteps((v) => !v)}
          >
            {showSteps ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            <span>{showSteps ? '收起详解' : '查看详解'}</span>
          </button>
          {checked && (
            <span
              className={`badge ${item.fields.every((f) => checkResult(f.id) === true) ? 'badge-success' : 'badge-danger'}`}
            >
              {item.fields.every((f) => checkResult(f.id) === true)
                ? '全部正确'
                : '部分有误，可展开详解核对'}
            </span>
          )}
        </div>
      </div>

      {showFormula && (
        <div className="callout callout-accent stack-sm">
          <MathFormula latex={item.formulaLatex} display />
          <div style={{ fontSize: 'var(--text-xs)' }}>{item.formulaNote}</div>
        </div>
      )}

      {showSteps && (
        <div className="callout stack-sm">
          {item.steps.map((st, idx) => (
            <div key={idx} className="stack-sm" style={{ gap: 4 }}>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                步骤 {idx + 1}：{st.title}
              </div>
              {st.text && <div style={{ fontSize: 'var(--text-sm)' }}>{st.text}</div>}
              {st.latex && <MathFormula latex={st.latex} display />}
            </div>
          ))}
          <div
            style={{
              paddingTop: 8,
              borderTop: '1px solid var(--color-border)',
              fontWeight: 700,
              fontSize: 'var(--text-sm)',
              color: 'var(--color-accent-ink)',
            }}
          >
            【参考答案】{item.finalAnswer}
          </div>
        </div>
      )}

      <MasteryBar
        level={level}
        isFavorite={isFavorite}
        onRate={onRate}
        onToggleFav={onToggleFav}
      />
    </article>
  );
}

function CorrelationLab() {
  const [rVal, setRVal] = useState(0.72);
  const [quizR, setQuizR] = useState<number>(-0.86);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);

  const label = classifyR(rVal);
  const dir = rVal === 0 ? '无方向' : rVal > 0 ? '正相关' : '负相关';
  const expectedQuiz = classifyR(quizR);

  const newQuiz = () => {
    const pool = [-1, -0.94, -0.86, -0.68, -0.42, -0.21, 0, 0.18, 0.39, 0.62, 0.85, 0.99, 1];
    const next = pool[Math.floor(Math.random() * pool.length)];
    setQuizR(next);
    setQuizPicked(null);
  };

  return (
    <section className="card stack-md">
      <div className="row-between">
        <h2 className="section-title">相关系数 r 程度速判器</h2>
        <span className="badge badge-accent tnum">
          r = {rVal.toFixed(2)} · {label}
        </span>
      </div>
      <div className="stack-sm">
        <input
          type="range"
          min={-1}
          max={1}
          step={0.01}
          value={rVal}
          onChange={(e) => setRVal(Number(e.target.value))}
          className="range-input"
          aria-label="拖动相关系数 r"
        />
        <div className="row-between subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
          <span>-1.00 完全负相关</span>
          <span>当前：{dir}（|r|={Math.abs(rVal).toFixed(2)}）</span>
          <span>+1.00 完全正相关</span>
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>取值范围</th>
              <th>相关程度</th>
            </tr>
          </thead>
          <tbody>
            {CORRELATION_LEVELS.map((lv) => {
              const hit = classifyR(rVal) === lv.label;
              return (
                <tr key={lv.code} className={hit ? 'is-total' : undefined}>
                  <td>{lv.code}</td>
                  <td>{lv.range}</td>
                  <td style={hit ? { color: 'var(--color-accent-ink)' } : undefined}>{lv.label}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card-subtle stack-sm">
        <div className="row-between">
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
            快判小测：若 r = <strong className="tnum">{quizR}</strong>，属于？
          </span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={newQuiz}>
            <Shuffle size={13} />
            换一题
          </button>
        </div>
        <div className="row-wrap">
          {CORRELATION_LEVELS.map((lv) => {
            const picked = quizPicked === lv.label;
            const isAns = expectedQuiz === lv.label;
            let cls = 'chip';
            if (quizPicked) {
              if (isAns) cls += ' is-active';
            }
            return (
              <button
                key={lv.code}
                type="button"
                className={cls}
                style={
                  quizPicked && picked && !isAns
                    ? { borderColor: 'var(--color-danger)', color: 'var(--color-danger)', background: 'var(--color-danger-soft)' }
                    : undefined
                }
                onClick={() => setQuizPicked(lv.label)}
              >
                {lv.label}
              </button>
            );
          })}
        </div>
        {quizPicked && (
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: quizPicked === expectedQuiz ? 'var(--color-success)' : 'var(--color-danger)' }}>
            {quizPicked === expectedQuiz
              ? `正确！|r| = ${Math.abs(quizR)}，属于「${expectedQuiz}」。`
              : `应选「${expectedQuiz}」（看绝对值 |r| = ${Math.abs(quizR)}）。`}
          </div>
        )}
      </div>
    </section>
  );
}

function IndexTemplateGenerator() {
  const [p0q0, setP0q0] = useState('1000');
  const [p0q1, setP0q1] = useState('1120');
  const [p1q1, setP1q1] = useState('1232');
  const [copied, setCopied] = useState(false);

  const a = Number(p0q0) || 0;
  const b = Number(p0q1) || 0;
  const c = Number(p1q1) || 0;

  const valid = a > 0 && b > 0 && c > 0;
  const k = valid ? c / a : 1;
  const kq = valid ? b / a : 1;
  const kp = valid ? c / b : 1;
  const dTotal = c - a;
  const dQ = b - a;
  const dP = c - b;

  const fmtPct = (ratio: number) => `${Math.abs((ratio - 1) * 100).toFixed(2)}%`;
  const verb = (diff: number) => (diff >= 0 ? '提高' : '下降');
  const moneyVerb = (diff: number) => (diff >= 0 ? '增加' : '减少');

  const text = valid
    ? `报告期销售额比基期销售额${verb(dTotal)} ${fmtPct(k)}，报告期销售额绝对量比基期${moneyVerb(dTotal)} ${Math.abs(dTotal).toFixed(2)} 元；这是由于销售量报告期比基期${verb(dQ)} ${fmtPct(kq)}，使销售额${moneyVerb(dQ)} ${Math.abs(dQ).toFixed(2)} 元，价格报告期比基期${verb(dP)} ${fmtPct(kp)}，使销售额${moneyVerb(dP)} ${Math.abs(dP).toFixed(2)} 元共同作用的结果。`
    : '请输入大于 0 的三个总值以自动套用综合分析表述模板。';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <section className="card stack-md">
      <div className="row-between">
        <h2 className="section-title">指数体系与综合分析模板生成器</h2>
        <span className="badge badge-blue">PPTX 第 49—50 页</span>
      </div>

      <MathFormula
        latex={String.raw`\bar{K}=\frac{\sum p_1q_1}{\sum p_0q_0}=\frac{\sum q_1p_0}{\sum q_0p_0}\times\frac{\sum p_1q_1}{\sum p_0q_1}=\bar{K}_q\times\bar{K}_p`}
        display
      />

      <div className="field-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
        <label className="field-label">
          <span>基期总额 ∑p₀q₀</span>
          <input type="number" className="text-input tnum" value={p0q0} onChange={(e) => setP0q0(e.target.value)} />
        </label>
        <label className="field-label">
          <span>假定总额 ∑p₀q₁</span>
          <input type="number" className="text-input tnum" value={p0q1} onChange={(e) => setP0q1(e.target.value)} />
        </label>
        <label className="field-label">
          <span>报告期总额 ∑p₁q₁</span>
          <input type="number" className="text-input tnum" value={p1q1} onChange={(e) => setP1q1(e.target.value)} />
        </label>
      </div>

      {valid && (
        <div className="stat-grid">
          <div className="stat-cell">
            <div className="stat-value tnum">{(k * 100).toFixed(2)}%</div>
            <div className="stat-name">总指数 K̄（{dTotal >= 0 ? '+' : ''}{dTotal.toFixed(1)}）</div>
          </div>
          <div className="stat-cell">
            <div className="stat-value tnum">{(kq * 100).toFixed(2)}%</div>
            <div className="stat-name">量指数 K̄q（{dQ >= 0 ? '+' : ''}{dQ.toFixed(1)}）</div>
          </div>
          <div className="stat-cell">
            <div className="stat-value tnum">{(kp * 100).toFixed(2)}%</div>
            <div className="stat-name">价指数 K̄p（{dP >= 0 ? '+' : ''}{dP.toFixed(1)}）</div>
          </div>
        </div>
      )}

      <div className="callout callout-accent stack-sm">
        <div style={{ fontSize: 'var(--text-sm)', lineHeight: 1.75 }}>{text}</div>
        <div>
          <button type="button" className="btn btn-sm btn-outline" onClick={handleCopy} disabled={!valid}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? '已复制模板文本' : '复制考场表述'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
