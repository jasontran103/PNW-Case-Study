"use client";

import { useState, useEffect } from "react";
import { JournalEntryForm } from "@/components/JournalEntryForm";
import { RecentEntries } from "@/components/RecentEntries";
import { PromptCard } from "@/components/PromptCard";
import { PromptGenerator } from "@/lib/prompts";
import { JournalStorage } from "@/lib/storage";
import { JournalEntry, Prompt } from "@/types/journal";
import { format } from "date-fns";
import { BookOpen, Sparkles } from "lucide-react";

export default function Home() {
  const [currentPrompt, setCurrentPrompt] = useState<Prompt | null>(null);
  const [recentEntries, setRecentEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // NEW STATES TO FIX HYDRATION
  const [entryCount, setEntryCount] = useState(0);
  const [weeklyCount, setWeeklyCount] = useState(0);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    loadRecentEntries();
    loadPrompt();
  }, []);

  const loadPrompt = async () => {
    const prompt = await PromptGenerator.getContextualPrompt();
    setCurrentPrompt(prompt);
  };

  const loadRecentEntries = () => {
    try {
      const entries = JournalStorage.getAllEntries();

      const sorted = entries
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        )
        .slice(0, 5);

      setRecentEntries(sorted);

      // UPDATE COUNTS HERE—NOT DURING RENDER
      setEntryCount(entries.length);

      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      const weekly = entries.filter(
        (e) => new Date(e.date) >= weekAgo
      ).length;

      setWeeklyCount(weekly);

      setIsLoading(false);
    } catch (error) {
      console.error("Error loading entries:", error);
      setIsLoading(false);
    }
  };

  const handleEntrySaved = async () => {
    loadRecentEntries();
    const prompt = await PromptGenerator.getContextualPrompt();
    setCurrentPrompt(prompt);
  };

  const handleNewPrompt = async () => {
    const prompt = await PromptGenerator.getContextualPrompt();
    setCurrentPrompt(prompt);
  };

  const todayEntry = recentEntries.find(
    (entry) =>
      format(new Date(entry.date), "yyyy-MM-dd") ===
      format(new Date(), "yyyy-MM-dd")
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <BookOpen className="w-8 h-8 text-primary-600" />
          Your Journal
        </h1>

        <p className="text-gray-600 dark:text-gray-300">
          {mounted && recentEntries.length > 0
            ? `You've written ${recentEntries.length} entries. ${
                todayEntry
                  ? "Great job writing today!"
                  : "Ready to write today?"
              }`
            : "Welcome! Start your journey of self-reflection."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Journal Entry Form */}
        <div className="lg:col-span-2 space-y-6">
          {currentPrompt && (
            <>
              <PromptCard
                prompt={currentPrompt}
                onNewPrompt={handleNewPrompt}
              />
              <JournalEntryForm
                prompt={currentPrompt}
                onSaved={handleEntrySaved}
              />
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-600" />
              Quick Stats
            </h2>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total Entries
                </p>
                <p className="text-2xl font-bold text-primary-600">
                  {mounted ? entryCount : 0}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  This Week
                </p>
                <p className="text-2xl font-bold text-primary-600">
                  {mounted ? weeklyCount : 0}
                </p>
              </div>
            </div>
          </div>

          {recentEntries.length > 0 && (
            <RecentEntries entries={recentEntries} isLoading={isLoading} />
          )}
        </div>
      </div>
    </div>
  );
}
