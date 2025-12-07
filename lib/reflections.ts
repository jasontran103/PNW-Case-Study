import { JournalEntry, ReflectionSummary, Theme } from '@/types/journal';
import { JournalStorage } from './storage';
import { getThemeStats } from './sentiment';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subWeeks, subMonths } from 'date-fns';

/**
 * Generate reflection summaries for weekly or monthly periods
 */
export class ReflectionGenerator {
  /**
   * Generate weekly summary
   */
  static async generateWeeklySummary(date: Date = new Date()): Promise<ReflectionSummary> {
    const weekStart = startOfWeek(date, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(date, { weekStartsOn: 1 });

    const entries = JournalStorage.getEntriesByDateRange(weekStart, weekEnd);
    return this.generateSummary(entries, 'weekly', weekStart, weekEnd);
  }

  /**
   * Generate monthly summary
   */
  static async generateMonthlySummary(date: Date = new Date()): Promise<ReflectionSummary> {
    const monthStart = startOfMonth(date);
    const monthEnd = endOfMonth(date);

    const entries = JournalStorage.getEntriesByDateRange(monthStart, monthEnd);
    return this.generateSummary(entries, 'monthly', monthStart, monthEnd);
  }

  /**
   * Generate summary for a period
   */
  private static async generateSummary(
    entries: JournalEntry[],
    period: 'weekly' | 'monthly',
    startDate: Date,
    endDate: Date
  ): Promise<ReflectionSummary> {
    if (entries.length === 0) {
      return {
        period,
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        keyThemes: [],
        sentimentTrend: 0,
        insights: ['No entries found for this period.'],
        entryCount: 0,
      };
    }

    const keyThemes = await getThemeStats(entries);
    const sentimentTrend = entries.reduce((sum, e) => sum + e.sentiment.score, 0) / entries.length;
    const insights = this.generateInsights(entries, keyThemes, sentimentTrend);

    return {
      period,
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd'),
      keyThemes: keyThemes.slice(0, 5), // Top 5 themes
      sentimentTrend,
      insights,
      entryCount: entries.length,
    };
  }

  /**
   * Generate human-readable insights
   */
  private static generateInsights(
    entries: JournalEntry[],
    themes: Theme[],
    avgSentiment: number
  ): string[] {
    const insights: string[] = [];

    // Entry frequency insight
    if (entries.length >= 5) {
      insights.push(`You wrote ${entries.length} entries this period - great consistency!`);
    } else if (entries.length > 0) {
      insights.push(`You wrote ${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} this period.`);
    }

    // Theme insights
    if (themes.length > 0) {
      const topTheme = themes[0];
      insights.push(`You wrote most frequently about "${topTheme.name}" - it appeared in ${topTheme.frequency} ${topTheme.frequency === 1 ? 'entry' : 'entries'}.`);
    }

    // Sentiment insights
    if (avgSentiment > 0.3) {
      insights.push('Your entries show a positive emotional tone overall.');
    } else if (avgSentiment < -0.3) {
      insights.push('Your entries reflect some challenging emotions. Remember, it\'s okay to feel difficult feelings.');
    } else {
      insights.push('Your entries show a balanced emotional range.');
    }

    // Pattern insights
    if (themes.length >= 2) {
      const positiveThemes = themes.filter((t) => t.sentiment > 0.2);
      const negativeThemes = themes.filter((t) => t.sentiment < -0.2);

      if (positiveThemes.length > 0) {
        insights.push(`You felt most positive when writing about: ${positiveThemes.map((t) => t.name).join(', ')}.`);
      }

      if (negativeThemes.length > 0 && positiveThemes.length > 0) {
        insights.push(`Consider exploring more of what brings you joy (${positiveThemes[0].name}) when you're feeling down.`);
      }
    }

    // Activity correlation (simple pattern detection)
    const entriesWithThemes = entries.filter((e) => e.themes.length > 0);
    if (entriesWithThemes.length > 2) {
      const creativityEntries = entries.filter((e) => e.themes.includes('creativity'));
      const healthEntries = entries.filter((e) => e.themes.includes('health'));

      if (creativityEntries.length > 0 && healthEntries.length > 0) {
        const creativitySentiment = creativityEntries.reduce((sum, e) => sum + e.sentiment.score, 0) / creativityEntries.length;
        const healthSentiment = healthEntries.reduce((sum, e) => sum + e.sentiment.score, 0) / healthEntries.length;

        if (creativitySentiment > 0.3 && healthSentiment > 0.3) {
          insights.push('You seem to feel most energized when combining creativity and health activities.');
        }
      }
    }

    return insights;
  }

  /**
   * Get or generate summary for a period
   */
  static async getOrGenerateSummary(period: 'weekly' | 'monthly', date: Date = new Date()): Promise<ReflectionSummary> {
    const summaries = JournalStorage.getSummaries();
    const periodStart = period === 'weekly' 
      ? startOfWeek(date, { weekStartsOn: 1 })
      : startOfMonth(date);
    
    const existing = summaries.find((s) => {
      const summaryStart = new Date(s.startDate);
      return s.period === period && 
             summaryStart.getTime() === periodStart.getTime();
    });

    if (existing) {
      return existing;
    }

    const summary = period === 'weekly' 
      ? await this.generateWeeklySummary(date)
      : await this.generateMonthlySummary(date);

    if (summary.entryCount > 0) {
      JournalStorage.saveSummary(summary);
    }

    return summary;
  }
}

