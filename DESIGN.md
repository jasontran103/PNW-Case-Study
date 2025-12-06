# Design Documentation

## Overview

The AI-Powered Journaling Companion is a private, client-side application that helps users maintain a consistent journaling practice through intelligent prompts, sentiment analysis, and pattern recognition.

## Architecture

### Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Storage**: LocalStorage (client-side only)

### Key Design Decisions

1. **Privacy-First**: All data processing happens on-device. No external API calls for sentiment analysis or data storage.
2. **Client-Side Only**: No backend required - all functionality runs in the browser.
3. **Progressive Enhancement**: Works offline after initial load.
4. **Accessibility**: ARIA labels, keyboard navigation, semantic HTML.

## Features

### 1. Dynamic, Empathetic Prompts

- **Context-Aware Generation**: Prompts are generated based on:
  - Recent entry themes (work, family, relationships, etc.)
  - Sentiment trends (positive, negative, neutral)
  - Entry frequency (welcomes returning users)
  - Time since last entry

- **Implementation**: `lib/prompts.ts` - `PromptGenerator` class

### 2. Private Sentiment & Theme Analysis

- **On-Device Analysis**: 
  - Keyword-based sentiment analysis (no external APIs)
  - Theme extraction using predefined keyword sets
  - Real-time analysis as entries are saved

- **Implementation**: `lib/sentiment.ts` - `SentimentAnalyzer` class

### 3. Insightful Reflection Summaries

- **Weekly/Monthly Summaries**:
  - Key themes identification
  - Sentiment trends
  - Pattern recognition (e.g., "You feel most energized when combining creativity and health")
  - Human-readable insights

- **Implementation**: `lib/reflections.ts` - `ReflectionGenerator` class

### 4. Visual Dashboard

- **Sentiment Trends**: Line chart showing emotional patterns over time
- **Theme Frequency**: Bar chart of most mentioned themes
- **Reflection Cards**: Summary cards with insights

- **Implementation**: `components/SentimentChart.tsx`, `components/ThemeChart.tsx`

## Data Model

### JournalEntry

```typescript
{
  id: string
  content: string
  date: string (ISO format)
  sentiment: { score: number, magnitude: number }
  themes: string[]
  mood?: Mood
  createdAt: number (timestamp)
}
```

### ReflectionSummary

```typescript
{
  period: 'weekly' | 'monthly'
  startDate: string
  endDate: string
  keyThemes: Theme[]
  sentimentTrend: number
  insights: string[]
  entryCount: number
}
```

## File Structure

```
journal-ai/
├── app/
│   ├── dashboard/        # Dashboard page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home/journal entry page
│   ├── error.tsx         # Error boundary
│   └── loading.tsx       # Loading state
├── components/
│   ├── Navigation.tsx
│   ├── JournalEntryForm.tsx
│   ├── PromptCard.tsx
│   ├── RecentEntries.tsx
│   ├── SentimentChart.tsx
│   ├── ThemeChart.tsx
│   ├── ReflectionSummaryCard.tsx
│   └── ErrorBoundary.tsx
├── lib/
│   ├── storage.ts        # LocalStorage utilities
│   ├── sentiment.ts      # Sentiment analysis
│   ├── prompts.ts         # Prompt generation
│   ├── reflections.ts     # Summary generation
│   └── utils.ts           # Utility functions
└── types/
    └── journal.ts         # TypeScript types
```

## User Flow

1. **First Visit**: User sees welcome prompt, writes first entry
2. **Daily Use**: 
   - Contextual prompt based on recent entries
   - Write entry → Auto-analyze sentiment/themes → Save
3. **Dashboard**: View trends, themes, and reflection summaries
4. **Reflection**: Weekly/monthly summaries with insights

## Privacy & Security

- ✅ All data stored in browser localStorage
- ✅ No external API calls
- ✅ No user tracking
- ✅ No data transmission
- ✅ Works completely offline

## Future Enhancements

1. **Export Functionality**: Export entries as PDF/JSON
2. **Search**: Full-text search across entries
3. **Tags**: User-defined tags for better organization
4. **Mood Tracking**: Visual mood selection
5. **Reminders**: Browser notifications for daily journaling
6. **Advanced NLP**: Integration with TensorFlow.js for more sophisticated analysis
7. **Data Backup**: Cloud sync option (opt-in)
8. **Multi-language Support**: Internationalization
9. **Dark Mode Toggle**: User preference
10. **Entry Templates**: Pre-defined templates for different journaling styles

## Performance Considerations

- **Lazy Loading**: Charts loaded only on dashboard
- **Memoization**: Chart data computed with useMemo
- **Optimistic Updates**: UI updates immediately, then syncs
- **Local Storage Limits**: Handles large datasets efficiently

## Testing Strategy

1. **Unit Tests**: Test sentiment analysis, prompt generation
2. **Integration Tests**: Test storage operations
3. **E2E Tests**: Test user flows (write entry, view dashboard)
4. **Accessibility Tests**: Screen reader compatibility

## Success Metrics

- **User Engagement**: Daily active users, entry frequency
- **Insightfulness**: User feedback on reflection summaries
- **Privacy Trust**: User confidence in data security
- **AI Application**: Accuracy of sentiment analysis and theme detection

