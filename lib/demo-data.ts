/**
 * Demo data utility for testing and development
 * This can be used to populate sample entries for demonstration
 */

import { JournalEntry } from '@/types/journal'
import { JournalStorage } from './storage'
import { SentimentAnalyzer } from './sentiment'
import { format, subDays } from 'date-fns'

const sampleEntries = [
  {
    content: "Today was a great day! I finished my project and felt really accomplished. My team was supportive and I'm grateful for their help. I went for a walk in the morning which gave me so much energy.",
    daysAgo: 0,
  },
  {
    content: "Feeling a bit stressed about work deadlines. There's so much to do and I'm worried I won't finish on time. But I'm trying to stay positive and take it one step at a time.",
    daysAgo: 1,
  },
  {
    content: "Had a wonderful conversation with my family today. We talked about our plans for the weekend and I felt really connected. Family time always brings me joy and reminds me what's important.",
    daysAgo: 2,
  },
  {
    content: "Started working on a creative project today. I had so many ideas flowing and felt really inspired. Creativity is such an important part of who I am.",
    daysAgo: 3,
  },
  {
    content: "Feeling anxious about an upcoming presentation. I've been practicing but still nervous. Trying to remember that I've prepared well and can do this.",
    daysAgo: 4,
  },
  {
    content: "Grateful for my health today. Went to the gym and felt strong. Exercise always improves my mood and helps me feel more balanced.",
    daysAgo: 5,
  },
  {
    content: "Work was challenging but I learned a lot. My colleague helped me understand a complex problem and I'm grateful for the support. Growth comes from challenges.",
    daysAgo: 6,
  },
  {
    content: "Feeling calm and peaceful today. Spent time reading and reflecting. Sometimes the quiet moments are the most valuable.",
    daysAgo: 7,
  },
]

/**
 * Generate demo entries for testing
 * WARNING: This will add entries to your storage
 */
export function generateDemoData(): void {
  if (typeof window === 'undefined') return

  const existingEntries = JournalStorage.getAllEntries()
  if (existingEntries.length > 0) {
    const confirmed = window.confirm(
      'You already have entries. Adding demo data will add more entries. Continue?'
    )
    if (!confirmed) return
  }

  const entries: JournalEntry[] = sampleEntries.map((sample, index) => {
    const date = subDays(new Date(), sample.daysAgo)
    const entry: JournalEntry = {
      id: `demo-${Date.now()}-${index}`,
      content: sample.content,
      date: format(date, 'yyyy-MM-dd'),
      sentiment: { score: 0, magnitude: 0 },
      themes: [],
      createdAt: date.getTime(),
    }

    return SentimentAnalyzer.analyzeEntry(entry)
  })

  entries.forEach((entry) => {
    JournalStorage.saveEntry(entry)
  })

  console.log(`Generated ${entries.length} demo entries`)
}

/**
 * Clear all demo data
 */
export function clearDemoData(): void {
  if (typeof window === 'undefined') return

  const confirmed = window.confirm(
    'This will delete ALL your journal entries. Are you sure?'
  )
  if (confirmed) {
    JournalStorage.clearAll()
    console.log('All data cleared')
    window.location.reload()
  }
}

