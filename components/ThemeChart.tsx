'use client'

import { JournalEntry } from '@/types/journal'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getThemeStats } from '@/lib/sentiment'
import { useState, useEffect } from 'react'

interface ThemeChartProps {
  entries: JournalEntry[]
}

export function ThemeChart({ entries }: ThemeChartProps) {
  const [chartData, setChartData] = useState<Array<{ name: string; frequency: number; sentiment: number }>>([])

  useEffect(() => {
    const loadThemes = async () => {
      const themes = await getThemeStats(entries)
      setChartData(themes.slice(0, 8).map((theme) => ({
        name: theme.name.charAt(0).toUpperCase() + theme.name.slice(1),
        frequency: theme.frequency,
        sentiment: Number(theme.sentiment.toFixed(2)),
      })))
    }
    loadThemes()
  }, [entries])

  if (entries.length === 0 || chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
        No themes detected yet. Keep writing to see patterns emerge!
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
        <XAxis type="number" tick={{ fill: 'currentColor' }} />
        <YAxis
          dataKey="name"
          type="category"
          width={100}
          tick={{ fill: 'currentColor' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Bar dataKey="frequency" fill="#0ea5e9" name="Mentions" />
      </BarChart>
    </ResponsiveContainer>
  )
}

