import { JournalEntry, ReflectionSummary } from '@/types/journal';

const STORAGE_KEYS = {
  ENTRIES: 'journal_entries',
  SUMMARIES: 'journal_summaries',
  SETTINGS: 'journal_settings',
} as const;

/**
 * Storage utility for managing journal entries in localStorage
 * All data is stored locally for privacy
 */
export class JournalStorage {
  /**
   * Save a journal entry
   */
  static saveEntry(entry: JournalEntry): void {
    try {
      const entries = this.getAllEntries();
      entries.push(entry);
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
    } catch (error) {
      console.error('Error saving entry:', error);
      throw new Error('Failed to save journal entry');
    }
  }

  /**
   * Get all journal entries
   */
  static getAllEntries(): JournalEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading entries:', error);
      return [];
    }
  }

  /**
   * Get entries within a date range
   */
  static getEntriesByDateRange(startDate: Date, endDate: Date): JournalEntry[] {
    const entries = this.getAllEntries();
    return entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= startDate && entryDate <= endDate;
    });
  }

  /**
   * Get entry by ID
   */
  static getEntryById(id: string): JournalEntry | null {
    const entries = this.getAllEntries();
    return entries.find((entry) => entry.id === id) || null;
  }

  /**
   * Update an existing entry
   */
  static updateEntry(id: string, updates: Partial<JournalEntry>): void {
    try {
      const entries = this.getAllEntries();
      const index = entries.findIndex((entry) => entry.id === id);
      if (index !== -1) {
        entries[index] = { ...entries[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
      }
    } catch (error) {
      console.error('Error updating entry:', error);
      throw new Error('Failed to update journal entry');
    }
  }

  /**
   * Delete an entry
   */
  static deleteEntry(id: string): void {
    try {
      const entries = this.getAllEntries();
      const filtered = entries.filter((entry) => entry.id !== id);
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting entry:', error);
      throw new Error('Failed to delete journal entry');
    }
  }

  /**
   * Save a reflection summary
   */
  static saveSummary(summary: ReflectionSummary): void {
    try {
      const summaries = this.getSummaries();
      summaries.push(summary);
      localStorage.setItem(STORAGE_KEYS.SUMMARIES, JSON.stringify(summaries));
    } catch (error) {
      console.error('Error saving summary:', error);
      throw new Error('Failed to save reflection summary');
    }
  }

  /**
   * Get all reflection summaries
   */
  static getSummaries(): ReflectionSummary[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUMMARIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading summaries:', error);
      return [];
    }
  }

  /**
   * Clear all data (for testing/reset)
   */
  static clearAll(): void {
    localStorage.removeItem(STORAGE_KEYS.ENTRIES);
    localStorage.removeItem(STORAGE_KEYS.SUMMARIES);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  }
}

