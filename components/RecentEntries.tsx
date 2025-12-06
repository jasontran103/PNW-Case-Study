'use client'

import { JournalEntry } from '@/types/journal'
import { format, formatDistanceToNow } from 'date-fns'
import { Calendar, Loader2 } from 'lucide-react'
import Link from 'next/link'

interface RecentEntriesProps {
  entries: JournalEntry[]
  isLoading: boolean
}

export function RecentEntries({ entries, isLoading }: RecentEntriesProps) {
  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center h-32">
          <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
        </div>
      </div>
    )
  }

  if (entries.length === 0) {
    return null
  }

  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'text-green-600 dark:text-green-400'
    if (score < -0.3) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getSentimentLabel = (score: number) => {
    if (score > 0.3) return 'Positive'
    if (score < -0.3) return 'Challenging'
    return 'Neutral'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-primary-600" />
        Recent Entries
      </h2>
      <div className="space-y-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="border-l-4 border-primary-500 pl-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-r transition-colors"
          >
            <div className="flex items-start justify-between mb-1">
              <time
                dateTime={entry.date}
                className="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {format(new Date(entry.date), 'MMM d, yyyy')}
              </time>
              <span
                className={`text-xs font-medium ${getSentimentColor(entry.sentiment.score)}`}
              >
                {getSentimentLabel(entry.sentiment.score)}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {entry.content}
            </p>
            {entry.themes.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {entry.themes.slice(0, 3).map((theme) => (
                  <span
                    key={theme}
                    className="text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

