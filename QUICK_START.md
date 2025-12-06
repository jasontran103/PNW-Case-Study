# Quick Start Guide

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## First Steps

1. **Write Your First Entry**
   - You'll see a contextual prompt on the home page
   - Click in the text area and start writing
   - Click "Save Entry" when done

2. **View Your Dashboard**
   - Click "Dashboard" in the navigation
   - See your sentiment trends and theme analysis
   - View weekly/monthly reflection summaries

3. **Keep Journaling**
   - Return daily to write entries
   - Prompts will become more contextual as you write more
   - Watch patterns emerge in your dashboard

## Key Features to Try

### Dynamic Prompts
- Write a few entries about work stress
- Notice how the next prompt adapts: "How did you find moments of calm today?"

### Sentiment Analysis
- Write entries with different emotional tones
- Check the dashboard to see sentiment trends over time

### Theme Detection
- Write about different topics (work, family, health, creativity)
- See them appear in your dashboard's theme chart

### Reflection Summaries
- Write entries for a week
- Check the weekly summary for insights and patterns

## Testing with Demo Data

If you want to see the app with sample data:

1. Open browser console (F12)
2. Run:
   ```javascript
   // Import the demo data function
   // Note: In a real scenario, you'd add a button in the UI
   // For now, you can add this to a component temporarily
   ```

Alternatively, you can add a temporary button in the UI to load demo data.

## Troubleshooting

### "Cannot find module" errors
- Run `npm install` to ensure all dependencies are installed

### LocalStorage errors
- Make sure you're running in a browser (not Node.js)
- Check that localStorage is enabled in your browser

### Charts not showing
- Make sure you have entries saved
- Check browser console for errors

## Project Structure Overview

- **`app/`** - Next.js pages (home, dashboard)
- **`components/`** - React components (forms, charts, cards)
- **`lib/`** - Core logic (sentiment analysis, prompts, storage)
- **`types/`** - TypeScript type definitions

## Next Steps

1. Read `DESIGN.md` for detailed architecture
2. Customize prompts in `lib/prompts.ts`
3. Adjust sentiment keywords in `lib/sentiment.ts`
4. Add your own features!

## Privacy Note

All data is stored in your browser's localStorage. To clear all data:
- Open browser DevTools (F12)
- Go to Application > Local Storage
- Delete entries starting with `journal_`

