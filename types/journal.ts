export interface JournalEntry {
  id: string;
  content: string;
  date: string;
  sentiment: SentimentScore;
  themes: string[];
  mood?: Mood;
  createdAt: number;
}

export interface SentimentScore {
  score: number; // -1 to 1, where -1 is very negative, 1 is very positive
  magnitude: number; // 0 to 1, intensity of the emotion
}

export type Mood = 'very-happy' | 'happy' | 'neutral' | 'sad' | 'very-sad' | 'anxious' | 'calm' | 'energized';

export interface Theme {
  name: string;
  frequency: number;
  sentiment: number;
  lastMentioned: string;
}

export interface ReflectionSummary {
  period: 'weekly' | 'monthly';
  startDate: string;
  endDate: string;
  keyThemes: Theme[];
  sentimentTrend: number;
  insights: string[];
  entryCount: number;
}

export interface Prompt {
  id: string;
  text: string;
  context?: string;
  category: 'reflection' | 'gratitude' | 'growth' | 'daily' | 'contextual';
}

