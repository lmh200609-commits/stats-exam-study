import { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Calculator,
  Home,
  ListChecks,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { MockExamModal } from './components/MockExamModal';
import { useStudyStore } from './hooks/useStudyStore';
import type { CalcSubTab, NavTab, ReciteSubTab } from './types';
import { CalcAnalysisView } from './views/CalcAnalysisView';
import { LibraryView } from './views/LibraryView';
import { OverviewView } from './views/OverviewView';
import { QuizView } from './views/QuizView';
import { ReciteView } from './views/ReciteView';

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'overview', label: '总览', icon: Home },
  { id: 'quiz', label: '刷题', icon: ListChecks },
  { id: 'recite', label: '速记', icon: BookOpen },
  { id: 'calc', label: '计算', icon: Calculator },
  { id: 'library', label: '题库', icon: Search },
];

function readHashTab(): NavTab {
  const h = window.location.hash.replace('#', '');
  if (h === 'quiz' || h === 'recite' || h === 'calc' || h === 'library') return h;
  return 'overview';
}

export default function App() {
  const store = useStudyStore();
  const [tab, setTab] = useState<NavTab>(() => readHashTab());
  const [reciteSub, setReciteSub] = useState<ReciteSubTab>('terms');
  const [calcSub, setCalcSub] = useState<CalcSubTab>('workshop');
  const [focusId, setFocusId] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState<'quick10' | 'full100' | null>(null);

  useEffect(() => {
    const onHash = () => setTab(readHashTab());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goTab = (next: NavTab, sub?: { recite?: ReciteSubTab; calc?: CalcSubTab }) => {
    setTab(next);
    if (sub?.recite) setReciteSub(sub.recite);
    if (sub?.calc) setCalcSub(sub.calc);
    if (window.location.hash !== `#${next}`) {
      window.history.replaceState(null, '', `#${next}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJump = (entryId: string) => {
    setFocusId(entryId);
    if (entryId.startsWith('Q-')) goTab('quiz');
    else if (entryId.startsWith('T-')) goTab('recite', { recite: 'terms' });
    else if (entryId.startsWith('S-')) goTab('recite', { recite: 'shorts' });
    else if (entryId.startsWith('D-') || entryId.startsWith('O-')) goTab('recite', { recite: 'designOpen' });
    else if (entryId.startsWith('C-')) goTab('calc', { calc: 'workshop' });
    else if (entryId.startsWith('A-')) goTab('calc', { calc: 'regression' });
    else if (entryId.startsWith('F-')) goTab('calc', { calc: 'formulas' });
  };

  const isDark =
    store.state.prefs.theme === 'dark' ||
    (store.state.prefs.theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const toggleQuickTheme = () => {
    store.updatePrefs({ theme: isDark ? 'light' : 'dark' });
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="top-header-inner">
          <button
            type="button"
            className="brand"
            onClick={() => goTab('overview')}
            aria-label="返回总览"
          >
            <span className="brand-mark">
              <BarChart3 size={18} />
            </span>
            <span className="brand-text">
              <span className="brand-title">统计学考前速记</span>
              <span className="brand-sub">期末 100 分靶向复习</span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="主导航">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`desktop-nav-btn ${tab === item.id ? 'is-active' : ''}`}
                  onClick={() => goTab(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleQuickTheme}
              aria-label={isDark ? '切换浅色主题' : '切换深色主题'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {tab === 'overview' && (
          <OverviewView
            state={store.state}
            onNavigate={goTab}
            onOpenMock={(m) => setMockMode(m)}
          />
        )}
        {tab === 'quiz' && (
          <QuizView
            state={store.state}
            favoriteSet={store.favoriteSet}
            wrongSet={store.wrongSet}
            onAnswer={store.recordMcqAnswer}
            onClearAnswer={store.clearMcqAnswer}
            onToggleFav={store.toggleFavorite}
            initialFocusId={focusId}
            onConsumeFocus={() => setFocusId(null)}
          />
        )}
        {tab === 'recite' && (
          <ReciteView
            subTab={reciteSub}
            onChangeSubTab={setReciteSub}
            state={store.state}
            favoriteSet={store.favoriteSet}
            onRate={store.setMastery}
            onToggleFav={store.toggleFavorite}
            onChangeDraft={store.setEssayDraft}
            focusId={focusId}
            onConsumeFocus={() => setFocusId(null)}
          />
        )}
        {tab === 'calc' && (
          <CalcAnalysisView
            subTab={calcSub}
            onChangeSubTab={setCalcSub}
            state={store.state}
            favoriteSet={store.favoriteSet}
            onRate={store.setMastery}
            onToggleFav={store.toggleFavorite}
            onPassCalc={store.markCalcPassed}
            focusId={focusId}
            onConsumeFocus={() => setFocusId(null)}
          />
        )}
        {tab === 'library' && (
          <LibraryView
            state={store.state}
            favoriteSet={store.favoriteSet}
            wrongSet={store.wrongSet}
            onJump={handleJump}
            onUpdatePrefs={store.updatePrefs}
            onResetAll={store.resetAll}
          />
        )}

        <footer className="site-footer">
          <span>数据来源：《统计学》总复习提纲（整合版）与 PPTX 例题体系</span>
          <span>纯前端静态托管 · 学习记录仅存本地</span>
        </footer>
      </main>

      <nav className="mobile-tabbar" aria-label="手机底部导航">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-tab-btn ${tab === item.id ? 'is-active' : ''}`}
              onClick={() => goTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {mockMode && (
        <MockExamModal
          mode={mockMode}
          onClose={() => setMockMode(null)}
          onFinish={(score, maxScore) => store.addMockHistory({ mode: mockMode, score, maxScore })}
        />
      )}
    </div>
  );
}
