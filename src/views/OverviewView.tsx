import {
  BookOpen,
  Calculator,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Layers,
  ListChecks,
  Sigma,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  CALC_ITEMS,
  DESIGN_ITEMS,
  MCQ_ITEMS,
  OPEN_ESSAY_ITEM,
  SHORT_ANSWER_ITEMS,
  TERM_ITEMS,
} from '../data/statsBank';
import type { CalcSubTab, NavTab, ReciteSubTab, StudyState } from '../types';

interface OverviewViewProps {
  state: StudyState;
  onNavigate: (tab: NavTab, sub?: { recite?: ReciteSubTab; calc?: CalcSubTab }) => void;
  onOpenMock: (mode: 'quick10' | 'full100') => void;
}

export function OverviewView({ state, onNavigate, onOpenMock }: OverviewViewProps) {
  const mcqTotal = MCQ_ITEMS.length;
  const mcqDone = MCQ_ITEMS.filter((q) => state.mcqAnswers[q.id]).length;
  const mcqRight = MCQ_ITEMS.filter((q) => state.mcqAnswers[q.id] === q.answer).length;

  const termMastered = TERM_ITEMS.filter((t) => state.mastery[t.id] === 'mastered').length;
  const shortMastered = SHORT_ANSWER_ITEMS.filter((s) => state.mastery[s.id] === 'mastered').length;
  const designMastered = DESIGN_ITEMS.filter((d) => state.mastery[d.id] === 'mastered').length;
  const calcItems = CALC_ITEMS.filter((c) => c.category === 'calc');
  const analysisItems = CALC_ITEMS.filter((c) => c.category === 'analysis');
  const calcMastered = calcItems.filter(
    (c) => state.mastery[c.id] === 'mastered' || state.calcPassedIds.includes(c.id)
  ).length;
  const analysisMastered = analysisItems.filter(
    (c) => state.mastery[c.id] === 'mastered' || state.calcPassedIds.includes(c.id)
  ).length;
  const openMastered = state.mastery[OPEN_ESSAY_ITEM.id] === 'mastered' ? 1 : 0;

  // Weighted 100-point exam readiness estimate
  const weightedScore = Math.round(
    (mcqRight / mcqTotal) * 10 +
      (designMastered / DESIGN_ITEMS.length) * 10 +
      (shortMastered / SHORT_ANSWER_ITEMS.length) * 20 +
      (calcMastered / calcItems.length) * 30 +
      (analysisMastered / analysisItems.length) * 20 +
      openMastered * 10
  );

  const totalCoreMastered =
    mcqRight + termMastered + shortMastered + designMastered + calcMastered + analysisMastered + openMastered;
  const totalCoreCount =
    mcqTotal +
    TERM_ITEMS.length +
    SHORT_ANSWER_ITEMS.length +
    DESIGN_ITEMS.length +
    calcItems.length +
    analysisItems.length +
    1;

  const ringRadius = 54;
  const ringCircum = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircum * (1 - Math.min(1, weightedScore / 100));

  const modules = [
    {
      key: 'mcq',
      title: '选择题刷题',
      subtitle: '7 章单选 · 含解析与勘误提示',
      scoreLabel: '10 分',
      done: mcqDone,
      total: mcqTotal,
      extra: mcqDone > 0 ? `答对 ${mcqRight} 题` : '未开始',
      icon: ListChecks,
      onClick: () => onNavigate('quiz'),
    },
    {
      key: 'terms',
      title: '名词闪卡',
      subtitle: '翻转记忆 · 关键词挖空',
      scoreLabel: '概念补充',
      done: termMastered,
      total: TERM_ITEMS.length,
      extra: `牢记 ${termMastered}/${TERM_ITEMS.length}`,
      icon: Layers,
      onClick: () => onNavigate('recite', { recite: 'terms' }),
    },
    {
      key: 'design',
      title: '方案设计题',
      subtitle: '调查方案 6 项 · 实施 7 步',
      scoreLabel: '10 分',
      done: designMastered,
      total: DESIGN_ITEMS.length,
      extra: `牢记 ${designMastered}/${DESIGN_ITEMS.length}`,
      icon: ClipboardCheck,
      onClick: () => onNavigate('recite', { recite: 'designOpen' }),
    },
    {
      key: 'short',
      title: '简答题精背',
      subtitle: '12 题踩分点 · 挖空自检',
      scoreLabel: '20 分',
      done: shortMastered,
      total: SHORT_ANSWER_ITEMS.length,
      extra: `牢记 ${shortMastered}/${SHORT_ANSWER_ITEMS.length}`,
      icon: BookOpen,
      onClick: () => onNavigate('recite', { recite: 'shorts' }),
    },
    {
      key: 'calc',
      title: 'PPTX 计算工坊',
      subtitle: '6 道核心例题 · 交互验算',
      scoreLabel: '30 分',
      done: calcMastered,
      total: calcItems.length,
      extra: `掌握 ${calcMastered}/${calcItems.length}`,
      icon: Calculator,
      onClick: () => onNavigate('calc', { calc: 'workshop' }),
    },
    {
      key: 'analysis',
      title: '回归与指数分析',
      subtitle: '相关系数滑块 · 模板生成',
      scoreLabel: '20 分',
      done: analysisMastered,
      total: analysisItems.length,
      extra: `掌握 ${analysisMastered}/${analysisItems.length}`,
      icon: TrendingUp,
      onClick: () => onNavigate('calc', { calc: 'regression' }),
    },
    {
      key: 'open',
      title: '开放题图文分析',
      subtitle: '2018—2022 建筑业增加值',
      scoreLabel: '10 分',
      done: openMastered,
      total: 1,
      extra: openMastered ? '已掌握' : '待复习',
      icon: FileText,
      onClick: () => onNavigate('recite', { recite: 'designOpen' }),
    },
  ];

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <h1 className="page-title">统计学考前速记</h1>
          <p className="page-desc">依据总复习提纲、PPTX 计算体系与 86 道单选整合，手机与电脑均可直接使用</p>
        </div>
        <span className="badge badge-accent tnum">错题本 {state.mcqWrongIds.length} 题</span>
      </div>

      {/* Readiness Card */}
      <section className="card stack-md" aria-label="复习进度总览">
        <div className="overview-hero">
          <div className="ring-wrap">
            <svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label={`考前掌握度折合 ${weightedScore} 分`}>
              <circle
                cx="66"
                cy="66"
                r={ringRadius}
                fill="none"
                stroke="var(--color-surface-3)"
                strokeWidth="11"
              />
              <circle
                cx="66"
                cy="66"
                r={ringRadius}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={ringCircum}
                strokeDashoffset={ringOffset}
                transform="rotate(-90 66 66)"
              />
            </svg>
            <div className="ring-center">
              <span className="ring-score tnum">{weightedScore}</span>
              <span className="ring-label">折合分 / 100</span>
            </div>
          </div>

          <div className="stack-md">
            <div className="stat-grid">
              <div className="stat-cell">
                <div className="stat-value tnum">
                  {totalCoreMastered}/{totalCoreCount}
                </div>
                <div className="stat-name">已掌握条目</div>
              </div>
              <div className="stat-cell">
                <div className="stat-value tnum">{state.todayCount}</div>
                <div className="stat-name">今日复习次</div>
              </div>
              <div className="stat-cell">
                <div className="stat-value tnum">{state.favorites.length}</div>
                <div className="stat-name">已收藏考点</div>
              </div>
            </div>

            <div className="callout">
              试卷参考分值结构：选择 10 分、方案设计 10 分、简答 20 分、计算 30 分、分析 20 分、开放 10 分（共 100 分）。所有进度自动保存在当前浏览器本地。
            </div>
          </div>
        </div>

        <div className="action-row">
          <button type="button" className="btn btn-primary" onClick={() => onOpenMock('quick10')}>
            <Zap size={16} />
            <span>10分选择速测</span>
          </button>
          <button type="button" className="btn btn-outline" onClick={() => onOpenMock('full100')}>
            <ClipboardCheck size={16} />
            <span>100分全真抽卷</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('calc', { calc: 'formulas' })}
          >
            <Sigma size={16} />
            <span>考前公式速查</span>
          </button>
        </div>
      </section>

      {/* Module Progress Cards */}
      <section className="stack-sm">
        <div className="row-between">
          <h2 className="section-title">复习模块</h2>
          <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
            点击卡片直达对应练习
          </span>
        </div>
        <div className="module-grid">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const ratio = mod.total > 0 ? mod.done / mod.total : 0;
            return (
              <button
                key={mod.key}
                type="button"
                className="module-card"
                onClick={mod.onClick}
              >
                <div className="row-between" style={{ width: '100%' }}>
                  <span className="row-wrap" style={{ gap: 8 }}>
                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: 'var(--color-accent-soft)',
                        color: 'var(--color-accent-ink)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon size={17} />
                    </span>
                    <span style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{mod.title}</span>
                  </span>
                  <span className="badge">{mod.scoreLabel}</span>
                </div>
                <div className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                  {mod.subtitle}
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, ratio))})`, opacity: ratio === 0 ? 0.25 : 1 }}
                  />
                </div>
                <div className="row-between" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                  <span className="subtle tnum">{mod.extra}</span>
                  <span className="row-wrap" style={{ gap: 2, color: 'var(--color-accent-ink)', fontWeight: 600 }}>
                    进入
                    <ChevronRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mock History */}
      {state.mockHistory.length > 0 && (
        <section className="card stack-sm">
          <h2 className="section-title">最近测验记录</h2>
          <div className="stack-sm">
            {state.mockHistory.slice(0, 5).map((rec) => (
              <div key={rec.id} className="card-subtle row-between">
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                  {rec.mode === 'quick10' ? '10分选择速测' : '100分全真抽卷'}
                </span>
                <span className="row-wrap" style={{ gap: 10 }}>
                  <span className="subtle tnum" style={{ fontSize: 'var(--text-xs)' }}>
                    {rec.timestamp}
                  </span>
                  <span className="badge badge-accent tnum">
                    {rec.score} / {rec.maxScore} 分
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
