'use client'

import { ReflectionSummary } from '@/types/journal'
import { format } from 'date-fns'
import { Lightbulb, Calendar, TrendingUp } from 'lucide-react'

interface ReflectionSummaryCardProps {
  summary: ReflectionSummary
}

export function ReflectionSummaryCard({ summary }: ReflectionSummaryCardProps) {
  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'text-green-600 dark:text-green-400'
    if (score < -0.3) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getSentimentLabel = (score: number) => {
    if (score > 0.3) return 'Positive'
    if (score < -0.3) return 'Challenging'
    return 'Balanced'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary-600" />
          {summary.period === 'weekly' ? 'Weekly' : 'Monthly'} Reflection
        </h2>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>
            {format(new Date(summary.startDate), 'MMM d')} - {format(new Date(summary.endDate), 'MMM d, yyyy')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Entries</p>
          <p className="text-2xl font-bold text-primary-600">{summary.entryCount}</p>
        </div>
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Sentiment</p>
          <p className={`text-2xl font-bold ${getSentimentColor(summary.sentimentTrend)}`}>
            {getSentimentLabel(summary.sentimentTrend)}
          </p>
        </div>
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Themes</p>
          <p className="text-2xl font-bold text-primary-600">{summary.keyThemes.length}</p>
        </div>
      </div>

      {summary.keyThemes.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            Key Themes
          </h3>
          <div className="flex flex-wrap gap-2">
            {summary.keyThemes.map((theme) => (
              <div
                key={theme.name}
                className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-lg"
              >
                <span className="font-medium">{theme.name.charAt(0).toUpperCase() + theme.name.slice(1)}</span>
                <span className="text-sm ml-2 opacity-75">({theme.frequency}x)</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Insights</h3>
        <ul className="space-y-2">
          {summary.insights.map((insight, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
            >
              <span className="text-primary-600 mt-1">•</span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

