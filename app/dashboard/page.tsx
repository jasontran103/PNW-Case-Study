'use client'

import { useState, useEffect } from 'react'
import { JournalStorage } from '@/lib/storage'
import { ReflectionGenerator } from '@/lib/reflections'
import { JournalEntry, ReflectionSummary } from '@/types/journal'
import { SentimentChart } from '@/components/SentimentChart'
import { ThemeChart } from '@/components/ThemeChart'
import { ReflectionSummaryCard } from '@/components/ReflectionSummaryCard'
import { format, subWeeks, subMonths } from 'date-fns'
import { BarChart3, TrendingUp, Calendar } from 'lucide-react'

export default function Dashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [weeklySummary, setWeeklySummary] = useState<ReflectionSummary | null>(null)
  const [monthlySummary, setMonthlySummary] = useState<ReflectionSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState<'weekly' | 'monthly'>('weekly')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const allEntries = JournalStorage.getAllEntries()
      setEntries(allEntries)

      const weekly = await ReflectionGenerator.getOrGenerateSummary('weekly')
      const monthly = await ReflectionGenerator.getOrGenerateSummary('monthly')

      setWeeklySummary(weekly)
      setMonthlySummary(monthly)
      setIsLoading(false)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
      setIsLoading(false)
    }
  }

  const currentSummary = selectedPeriod === 'weekly' ? weeklySummary : monthlySummary

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-600 dark:text-gray-400">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Dashboard</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Start writing journal entries to see your insights and trends here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <BarChart3 className="w-8 h-8 text-primary-600" />
          Your Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Discover patterns and trends in your journaling journey
        </p>
      </div>

      {/* Period Selector */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setSelectedPeriod('weekly')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedPeriod === 'weekly'
              ? 'bg-primary-600 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          Weekly
        </button>
        <button
          onClick={() => setSelectedPeriod('monthly')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedPeriod === 'monthly'
              ? 'bg-primary-600 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          Monthly
        </button>
      </div>

      {/* Reflection Summary */}
      {currentSummary && (
        <div className="mb-6">
          <ReflectionSummaryCard summary={currentSummary} />
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            Sentiment Trends
          </h2>
          <SentimentChart entries={entries} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Key Themes
          </h2>
          <ThemeChart entries={entries} />
        </div>
      </div>
    </div>
  )
}

