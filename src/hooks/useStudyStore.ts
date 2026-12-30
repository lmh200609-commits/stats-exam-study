import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AnswerKey, FontScale, MasteryLevel, MockHistoryRecord, StudyState, ThemeMode } from '../types';

const STORAGE_KEY = 'stats_exam_v1';

function getTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createInitialState(): StudyState {
  return {
    mcqAnswers: {},
    mcqWrongIds: [],
    mastery: {},
    favorites: [],
    calcPassedIds: [],
    essayDraft: '',
    todayDate: getTodayStr(),
    todayCount: 0,
    mockHistory: [],
    prefs: {
      theme: 'system',
      fontScale: 'standard',
      defaultCloze: true,
    },
  };
}

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    const today = getTodayStr();
    return {
      mcqAnswers: parsed.mcqAnswers ?? {},
      mcqWrongIds: Array.isArray(parsed.mcqWrongIds) ? parsed.mcqWrongIds : [],
      mastery: parsed.mastery ?? {},
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      calcPassedIds: Array.isArray(parsed.calcPassedIds) ? parsed.calcPassedIds : [],
      essayDraft: typeof parsed.essayDraft === 'string' ? parsed.essayDraft : '',
      todayDate: today,
      todayCount: parsed.todayDate === today && typeof parsed.todayCount === 'number' ? parsed.todayCount : 0,
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory.slice(0, 20) : [],
      prefs: {
        theme: parsed.prefs?.theme ?? 'system',
        fontScale: parsed.prefs?.fontScale ?? 'standard',
        defaultCloze: parsed.prefs?.defaultCloze ?? true,
      },
    };
  } catch {
    return createInitialState();
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [state]);

  // Apply theme and font scale to document root
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const mode = state.prefs.theme;
      const isDark = mode === 'dark' || (mode === 'system' && mq.matches);
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isDark ? '#0d1110' : '#0d7a6f');
    };

    applyTheme();
    root.setAttribute('data-font-scale', state.prefs.fontScale);

    if (state.prefs.theme === 'system') {
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
  }, [state.prefs.theme, state.prefs.fontScale]);

  const bumpToday = (prev: StudyState) => {
    const today = getTodayStr();
    return {
      todayDate: today,
      todayCount: prev.todayDate === today ? prev.todayCount + 1 : 1,
    };
  };

  const recordMcqAnswer = useCallback((id: string, picked: AnswerKey, correct: AnswerKey) => {
    setState((prev) => {
      const isRight = picked === correct;
      const wrongSet = new Set(prev.mcqWrongIds);
      if (isRight) {
        wrongSet.delete(id);
      } else {
        wrongSet.add(id);
      }
      return {
        ...prev,
        ...bumpToday(prev),
        mcqAnswers: { ...prev.mcqAnswers, [id]: picked },
        mcqWrongIds: Array.from(wrongSet),
      };
    });
  }, []);

  const clearMcqAnswer = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.mcqAnswers };
      delete next[id];
      return { ...prev, mcqAnswers: next };
    });
  }, []);

  const removeWrong = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      mcqWrongIds: prev.mcqWrongIds.filter((x) => x !== id),
    }));
  }, []);

  const setMastery = useCallback((id: string, level: MasteryLevel) => {
    setState((prev) => ({
      ...prev,
      ...bumpToday(prev),
      mastery: { ...prev.mastery, [id]: level },
    }));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(id);
      return {
        ...prev,
        favorites: exists ? prev.favorites.filter((x) => x !== id) : [...prev.favorites, id],
      };
    });
  }, []);

  const markCalcPassed = useCallback((id: string) => {
    setState((prev) => {
      const set = new Set(prev.calcPassedIds);
      set.add(id);
      return {
        ...prev,
        ...bumpToday(prev),
        calcPassedIds: Array.from(set),
        mastery: { ...prev.mastery, [id]: prev.mastery[id] ?? 'mastered' },
      };
    });
  }, []);

  const setEssayDraft = useCallback((draft: string) => {
    setState((prev) => ({ ...prev, essayDraft: draft }));
  }, []);

  const addMockHistory = useCallback((record: Omit<MockHistoryRecord, 'id' | 'timestamp'>) => {
    const entry: MockHistoryRecord = {
      ...record,
      id: `mock-${Date.now()}`,
      timestamp: new Date().toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
    };
    setState((prev) => ({
      ...prev,
      ...bumpToday(prev),
      mockHistory: [entry, ...prev.mockHistory].slice(0, 20),
    }));
  }, []);

  const updatePrefs = useCallback((patch: Partial<{ theme: ThemeMode; fontScale: FontScale; defaultCloze: boolean }>) => {
    setState((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, ...patch },
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState(createInitialState());
  }, []);

  const favoriteSet = useMemo(() => new Set(state.favorites), [state.favorites]);
  const wrongSet = useMemo(() => new Set(state.mcqWrongIds), [state.mcqWrongIds]);

  return {
    state,
    favoriteSet,
    wrongSet,
    recordMcqAnswer,
    clearMcqAnswer,
    removeWrong,
    setMastery,
    toggleFavorite,
    markCalcPassed,
    setEssayDraft,
    addMockHistory,
    updatePrefs,
    resetAll,
  };
}
