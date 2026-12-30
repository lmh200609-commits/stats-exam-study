export type NavTab = 'overview' | 'quiz' | 'recite' | 'calc' | 'library';
export type ReciteSubTab = 'terms' | 'shorts' | 'designOpen';
export type CalcSubTab = 'workshop' | 'regression' | 'formulas';
export type MasteryLevel = 'hard' | 'fuzzy' | 'mastered';
export type ThemeMode = 'system' | 'light' | 'dark';
export type FontScale = 'standard' | 'large';
export type AnswerKey = 'A' | 'B' | 'C' | 'D';

export interface McqItem {
  id: string;
  chapterId: string;
  chapterTitle: string;
  number: number;
  stem: string;
  options: { key: AnswerKey; text: string }[];
  answer: AnswerKey;
  explanation: string;
  note?: string;
}

export interface TermItem {
  id: string;
  number: number;
  term: string;
  definition: string;
  clozeKeywords: string[];
}

export interface DesignSchemeItem {
  id: string;
  number: number;
  title: string;
  prompt: string;
  steps: string[];
  tip: string;
}

export interface ShortAnswerItem {
  id: string;
  number: number;
  question: string;
  answer: string;
  keyPoints: string[];
  clozeKeywords: string[];
}

export interface FormulaCard {
  id: string;
  category: string;
  title: string;
  latex: string;
  condition?: string;
  note?: string;
}

export interface CalcCheckField {
  id: string;
  label: string;
  placeholder: string;
  kind: 'number' | 'choice';
  expected?: number;
  tolerance?: number;
  unit?: string;
  choices?: string[];
  expectedChoice?: string;
}

export interface CalcStep {
  title: string;
  text?: string;
  latex?: string;
}

export interface CalcItem {
  id: string;
  number: number;
  source: string;
  category: 'calc' | 'analysis';
  title: string;
  prompt: string;
  rawHeaders: string[];
  rawRows: string[][];
  helperHeaders?: string[];
  helperRows?: string[][];
  helperNote?: string;
  formulaLatex: string;
  formulaNote: string;
  fields: CalcCheckField[];
  steps: CalcStep[];
  finalAnswer: string;
}

export interface OpenEssayItem {
  id: string;
  title: string;
  prompt: string;
  years: { year: string; value: number; growth: number }[];
  scoringPoints: string[];
  referenceAnswer: string;
  clozeKeywords: string[];
}

export interface MockHistoryRecord {
  id: string;
  mode: 'quick10' | 'full100';
  score: number;
  maxScore: number;
  timestamp: string;
}

export interface StudyState {
  mcqAnswers: Record<string, AnswerKey>;
  mcqWrongIds: string[];
  mastery: Record<string, MasteryLevel>;
  favorites: string[];
  calcPassedIds: string[];
  essayDraft: string;
  todayDate: string;
  todayCount: number;
  mockHistory: MockHistoryRecord[];
  prefs: {
    theme: ThemeMode;
    fontScale: FontScale;
    defaultCloze: boolean;
  };
}
