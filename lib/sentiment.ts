import { JournalEntry, SentimentScore, Theme } from '@/types/journal';

/**
 * Simple sentiment analysis using keyword-based approach
 * This runs entirely on-device for privacy
 */
export class SentimentAnalyzer {
  private static positiveWords = [
    'happy', 'joy', 'excited', 'grateful', 'thankful', 'blessed', 'love', 'loved',
    'wonderful', 'amazing', 'great', 'good', 'excellent', 'fantastic', 'brilliant',
    'proud', 'accomplished', 'successful', 'confident', 'hopeful', 'optimistic',
    'peaceful', 'calm', 'relaxed', 'content', 'satisfied', 'fulfilled', 'energized',
    'motivated', 'inspired', 'creative', 'productive', 'focused', 'clear'
  ];

  private static negativeWords = [
    'sad', 'depressed', 'anxious', 'worried', 'stressed', 'overwhelmed', 'frustrated',
    'angry', 'mad', 'upset', 'disappointed', 'hurt', 'lonely', 'isolated', 'tired',
    'exhausted', 'drained', 'burned out', 'confused', 'lost', 'helpless', 'hopeless',
    'guilty', 'ashamed', 'embarrassed', 'afraid', 'scared', 'fearful', 'nervous',
    'uncomfortable', 'painful', 'difficult', 'challenging', 'struggling', 'failing'
  ];

  private static themeKeywords: Record<string, string[]> = {
    'work': ['work', 'job', 'career', 'office', 'colleague', 'boss', 'meeting', 'project', 'deadline', 'task'],
    'family': ['family', 'parent', 'child', 'sibling', 'mother', 'father', 'son', 'daughter', 'relative'],
    'relationships': ['friend', 'partner', 'relationship', 'dating', 'love', 'romance', 'social'],
    'health': ['health', 'exercise', 'workout', 'fitness', 'diet', 'illness', 'pain', 'doctor', 'medical'],
    'creativity': ['creative', 'art', 'music', 'writing', 'drawing', 'design', 'project', 'idea', 'inspiration'],
    'stress': ['stress', 'anxious', 'worried', 'overwhelmed', 'pressure', 'tension', 'nervous'],
    'gratitude': ['grateful', 'thankful', 'blessed', 'appreciate', 'appreciation'],
    'growth': ['learned', 'growth', 'improved', 'progress', 'better', 'development', 'skill'],
  };

  /**
   * Analyze sentiment of a text entry
   */
  static analyze(text: string): SentimentScore {
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    
    let positiveCount = 0;
    let negativeCount = 0;
    let totalWords = words.length;

    // Count positive and negative words
    words.forEach((word) => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (this.positiveWords.includes(cleanWord)) {
        positiveCount++;
      }
      if (this.negativeWords.includes(cleanWord)) {
        negativeCount++;
      }
    });

    // Calculate sentiment score (-1 to 1)
    const score = totalWords > 0
      ? (positiveCount - negativeCount) / Math.max(totalWords * 0.1, 1)
      : 0;

    // Clamp score to -1 to 1 range
    const clampedScore = Math.max(-1, Math.min(1, score));

    // Calculate magnitude (intensity)
    const magnitude = Math.min(1, (positiveCount + negativeCount) / Math.max(totalWords * 0.1, 1));

    return {
      score: clampedScore,
      magnitude: magnitude,
    };
  }

  /**
   * Extract themes from journal entry
   */
  static extractThemes(text: string): string[] {
    const lowerText = text.toLowerCase();
    const themes: string[] = [];

    Object.entries(this.themeKeywords).forEach(([theme, keywords]) => {
      const matches = keywords.filter((keyword) => lowerText.includes(keyword));
      if (matches.length > 0) {
        themes.push(theme);
      }
    });

    return themes;
  }

  /**
   * Analyze entry and return full analysis
   */
  static analyzeEntry(entry: JournalEntry): JournalEntry {
    const sentiment = this.analyze(entry.content);
    const themes = this.extractThemes(entry.content);

    return {
      ...entry,
      sentiment,
      themes,
    };
  }

  /**
   * Get theme statistics from multiple entries
   */
  static getThemeStats(entries: JournalEntry[]): Theme[] {
    const themeMap = new Map<string, { count: number; totalSentiment: number; lastDate: string }>();

    entries.forEach((entry) => {
      entry.themes.forEach((theme) => {
        const existing = themeMap.get(theme) || { count: 0, totalSentiment: 0, lastDate: entry.date };
        themeMap.set(theme, {
          count: existing.count + 1,
          totalSentiment: existing.totalSentiment + entry.sentiment.score,
          lastDate: entry.date > existing.lastDate ? entry.date : existing.lastDate,
        });
      });
    });

    return Array.from(themeMap.entries()).map(([name, stats]) => ({
      name,
      frequency: stats.count,
      sentiment: stats.totalSentiment / stats.count,
      lastMentioned: stats.lastDate,
    })).sort((a, b) => b.frequency - a.frequency);
  }
}

