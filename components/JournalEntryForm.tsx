'use client'

import { useState } from 'react'
import { Prompt, JournalEntry } from '@/types/journal'
import { JournalStorage } from '@/lib/storage'
import { analyzeEmotion, extractThemes } from '@/lib/sentiment'
import { format } from 'date-fns'
import { Save, Loader2 } from 'lucide-react'

interface JournalEntryFormProps {
  prompt: Prompt
  onSaved: () => void
}

export function JournalEntryForm({ prompt, onSaved }: JournalEntryFormProps) {
  const [content, setContent] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!content.trim()) {
      setError('Please write something before saving.')
      return
    }

    setIsSaving(true)
    setError(null)
    setSuccess(false)

    try {
      // Create entry
      const entry: JournalEntry = {
        id: `entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        content: content.trim(),
        date: format(new Date(), 'yyyy-MM-dd'),
        sentiment: { score: 0, label: 'neutral' },
        themes: [],
        createdAt: Date.now(),
      }

      // Analyze sentiment and themes
      const sentiment = await analyzeEmotion(entry.content)
      const themes = await extractThemes(entry.content)

      // Save entry
      JournalStorage.saveEntry({...entry, sentiment, themes})

      // Reset form
      setContent('')
      setSuccess(true)
      
      // Call callback
      onSaved()

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error('Error saving entry:', err)
      setError('Failed to save entry. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="mb-4">
        <label htmlFor="journal-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Your Thoughts
        </label>
        <textarea
          id="journal-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write freely... there's no judgment here."
          rows={12}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
          aria-label="Journal entry content"
          aria-describedby="word-count"
        />
        <div className="mt-2 flex justify-between items-center">
          <span id="word-count" className="text-sm text-gray-500 dark:text-gray-400">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </span>
          {error && (
            <span className="text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </span>
          )}
          {success && (
            <span className="text-sm text-green-600 dark:text-green-400" role="status">
              Entry saved successfully!
            </span>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSaving || !content.trim()}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {isSaving ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Saving...</span>
          </>
        ) : (
          <>
            <Save className="w-5 h-5" />
            <span>Save Entry</span>
          </>
        )}
      </button>
    </form>
  )
}

