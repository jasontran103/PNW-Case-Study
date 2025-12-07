"use server";

import { InferenceClient } from "@huggingface/inference";
import { JournalEntry, SentimentScore, Theme } from "@/types/journal";

const hf = new InferenceClient(process.env.HF_API_KEY);

// Emotion to sentiment score mapping
// Based on j-hartmann/emotion-english-distilroberta-base model outputs
const emotionToSentiment: Record<string, number> = {
  'joy': 0.8,
  'surprise': 0.3,
  'neutral': 0.0,
  'sadness': -0.7,
  'fear': -0.6,
  'anger': -0.8,
  'disgust': -0.7,
};

/**
 * Convert emotion classification result to SentimentScore
 */
function convertEmotionToSentiment(result: Array<{ label: string; score: number }>): SentimentScore {
  if (!result || result.length === 0) {
    return { score: 0, label: 'neutral' };
  }

  // Find the emotion with the highest score
  const topEmotion = result.reduce((prev, current) => 
    current.score > prev.score ? current : prev
  );

  const emotionLabel = topEmotion.label.toLowerCase().trim();
  const confidence = Math.min(1, Math.max(0, topEmotion.score));

  // Map emotion to sentiment score (-1 to 1)
  const baseScore = emotionToSentiment[emotionLabel] ?? 0;

  return {
    score: Math.max(-1, Math.min(1, baseScore)),
    label: emotionLabel,
  };
}

export async function analyzeEmotion(text: string): Promise<SentimentScore> {
  if (!text) return { score: 0, label: 'neutral' }

  try {
    const result = await hf.textClassification({
      model: "j-hartmann/emotion-english-distilroberta-base",
      inputs: text,
    });

    // Normalize result to flat array
    const predictions = Array.isArray(result[0]) ? result[0] : result;

    // Pick top emotion
    const topEmotion = predictions.reduce((prev, current) =>
      current.score > prev.score ? current : prev
    );

    const emotionLabel = topEmotion.label.toLowerCase().trim();
    const confidence = Math.min(1, Math.max(0, topEmotion.score));
    const baseScore = emotionToSentiment[emotionLabel] ?? 0;

    return {
      score: Math.max(-1, Math.min(1, baseScore)),
      label: emotionLabel,  // ✅ return top emotion label
    };
  } catch (error) {
    console.error('Error analyzing emotion:', error);
    return { score: 0, label: 'neutral' };
  }
}


// Theme keywords for extraction (keyword-based, doesn't require API)
const themeKeywords: Record<string, string[]> = {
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
 * Extract themes from journal entry (keyword-based, client-side compatible)
 */
export async function extractThemes(text: string): Promise<string[]> {
  const lowerText = text.toLowerCase();
  const themes: string[] = [];

  Object.entries(themeKeywords).forEach(([theme, keywords]) => {
    const matches = keywords.filter((keyword) => lowerText.includes(keyword));
    if (matches.length > 0) {
      themes.push(theme);
    }
  });

  return themes;
}

/**
 * Analyze entry and return full analysis (sentiment + themes)
 * Note: This is a server action, so it should be called from server components or API routes
 */
export async function analyzeEntry(entry: JournalEntry): Promise<JournalEntry> {
  const sentiment = await analyzeEmotion(entry.content);
  const themes = await extractThemes(entry.content);

  return {
    ...entry,
    sentiment,
    themes,
  };
}

/**
 * Get theme statistics from multiple entries
 */
export async function getThemeStats(entries: JournalEntry[]): Promise<Theme[]> {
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