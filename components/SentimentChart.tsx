'use client'

import { JournalEntry } from '@/types/journal'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, subDays } from 'date-fns'
import { useMemo } from 'react'

interface SentimentChartProps {
  entries: JournalEntry[]
}

export function SentimentChart({ entries }: SentimentChartProps) {
  const chartData = useMemo(() => {
    // Get last 30 days
    const days = 30
    const data: { date: string; sentiment: number; count: number }[] = []

    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(new Date(), i)
      const dateStr = format(date, 'yyyy-MM-dd')
      
      const dayEntries = entries.filter(
        (entry) => format(new Date(entry.date), 'yyyy-MM-dd') === dateStr
      )

      if (dayEntries.length > 0) {
        const avgSentiment =
          dayEntries.reduce((sum, e) => sum + e.sentiment.score, 0) / dayEntries.length
        data.push({
          date: format(date, 'MMM d'),
          sentiment: Number(avgSentiment.toFixed(2)),
          count: dayEntries.length,
        })
      } else {
        data.push({
          date: format(date, 'MMM d'),
          sentiment: 0,
          count: 0,
        })
      }
    }

    return data
  }, [entries])

  if (entries.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
        No data available
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
        <XAxis
          dataKey="date"
          className="text-xs"
          tick={{ fill: 'currentColor' }}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis
          domain={[-1, 1]}
          tick={{ fill: 'currentColor' }}
          label={{ value: 'Sentiment', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
          formatter={(value: number) => [
            value.toFixed(2),
            'Sentiment',
          ]}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="sentiment"
          stroke="#0ea5e9"
          strokeWidth={2}
          dot={{ r: 4 }}
          name="Sentiment Score"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

