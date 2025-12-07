import { Prompt } from '@/types/journal';
import { JournalEntry } from '@/types/journal';
import { JournalStorage } from './storage';
import { getThemeStats } from './sentiment';

/**
 * Generate context-aware prompts based on user's journal history
 */
export class PromptGenerator {
  private static basePrompts: Prompt[] = [
    {
      id: 'daily-1',
      text: "What's one thing that made you smile today?",
      category: 'daily',
    },
    {
      id: 'daily-2',
      text: "How are you feeling right now, and what's contributing to that feeling?",
      category: 'daily',
    },
    {
      id: 'gratitude-1',
      text: "What are three things you're grateful for today?",
      category: 'gratitude',
    },
    {
      id: 'reflection-1',
      text: "What's something you learned about yourself today?",
      category: 'reflection',
    },
    {
      id: 'growth-1',
      text: "What challenge did you face today, and how did you handle it?",
      category: 'growth',
    },
    {
      id: 'daily-3',
      text: "Describe a moment today when you felt truly present.",
      category: 'daily',
    },
  ];

  /**
   * Get a contextual prompt based on recent entries
   */
  static async getContextualPrompt(): Promise<Prompt> {
    const entries = JournalStorage.getAllEntries();
    
    if (entries.length === 0) {
      // First-time user
      return {
        id: 'welcome-1',
        text: "Welcome! How are you feeling today? What's on your mind?",
        category: 'daily',
      };
    }

    function parseLocalDate(dateStr: string) {
      const [year, month, day] = dateStr.split('-').map(Number);
      return new Date(year, month - 1, day); // month is 0-indexed
    }
    

    const recentEntries = entries
    .filter((entry) => {
      const entryDate = parseLocalDate(entry.date); // use local date
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      weekAgo.setHours(0, 0, 0, 0); // start of day
  
      return entryDate >= weekAgo;
    })
    .sort((a, b) => parseLocalDate(b.date).getTime() - parseLocalDate(a.date).getTime());  


    if (recentEntries.length === 0) {
      return this.getRandomBasePrompt();
    }

    // Analyze recent patterns
    const recentThemes = await getThemeStats(recentEntries);
    const avgSentiment = recentEntries.reduce((sum, e) => sum + e.sentiment.score, 0) / recentEntries.length;
    const lastEntry = recentEntries[0];

    // Generate contextual prompt based on patterns
    if (avgSentiment < -0.3) {
      // User has been feeling down
      const stressTheme = recentThemes.find((t) => t.name === 'stress');
      if (stressTheme) {
        return {
          id: 'contextual-stress',
          text: "I noticed you've been dealing with stress lately. What's one small thing that helped you feel better today, even if just for a moment?",
          category: 'contextual',
          context: 'stress-support',
        };
      }
      return {
        id: 'contextual-support',
        text: "It seems like things have been challenging. What's one thing that brought you comfort or hope today?",
        category: 'contextual',
        context: 'emotional-support',
      };
    }

    if (recentThemes.length > 0) {
      const topTheme = recentThemes[0];
      
      if (topTheme.name === 'work' && avgSentiment < 0) {
        return {
          id: 'contextual-work',
          text: "You've been writing about work challenges. How did you find moments of balance or calm today?",
          category: 'contextual',
          context: 'work-balance',
        };
      }

      if (topTheme.name === 'family' || topTheme.name === 'relationships') {
        return {
          id: 'contextual-relationships',
          text: "You've been reflecting on relationships. What's something positive you experienced in your connections with others today?",
          category: 'contextual',
          context: 'relationships',
        };
      }

      if (topTheme.name === 'creativity') {
        return {
          id: 'contextual-creativity',
          text: "I see you've been exploring creative ideas. What inspired you or sparked your imagination today?",
          category: 'contextual',
          context: 'creativity',
        };
      }
    }

    // Check if user hasn't written in a while
    const lastEntryDate = new Date(lastEntry.date);
    const daysSinceLastEntry = Math.floor(
      (Date.now() - lastEntryDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceLastEntry > 2) {
      return {
        id: 'contextual-return',
        text: "Welcome back! What's been happening since your last entry? How have you been feeling?",
        category: 'contextual',
        context: 'returning-user',
      };
    }

    // Default: return a random base prompt
    return this.getRandomBasePrompt();
  }

  /**
   * Get a random base prompt
   */
  static getRandomBasePrompt(): Prompt {
    const randomIndex = Math.floor(Math.random() * this.basePrompts.length);
    return this.basePrompts[randomIndex];
  }

  /**
   * Get all available prompts
   */
  static getAllPrompts(): Prompt[] {
    return [...this.basePrompts];
  }
}

