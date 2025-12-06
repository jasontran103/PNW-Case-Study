'use client'

import { Prompt } from '@/types/journal'
import { Sparkles, RefreshCw } from 'lucide-react'
import { useState } from 'react'

interface PromptCardProps {
  prompt: Prompt
  onNewPrompt: () => void
}

export function PromptCard({ prompt, onNewPrompt }: PromptCardProps) {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      onNewPrompt()
      setIsRefreshing(false)
    }, 300)
  }

  return (
    <div className="bg-gradient-to-br from-primary-500 to-indigo-600 rounded-lg shadow-lg p-6 text-white">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Today's Prompt</h3>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50"
          aria-label="Get new prompt"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>
      <p className="text-lg leading-relaxed">{prompt.text}</p>
      {prompt.context && (
        <p className="text-sm mt-2 opacity-90 italic">
          Based on your recent entries
        </p>
      )}
    </div>
  )
}

