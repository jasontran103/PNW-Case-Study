# MindScribe AI

A private, empathetic, and intelligent journaling companion that makes self-reflection a seamless and insightful daily habit.

## 🎥 Demo Video

Watch the demo on Loom: [MindScribe AI Demo](https://www.loom.com/share/dcd9a881b7934b258555368671080aeb)

## 🎯 Features

- **Dynamic, Empathetic Prompts**: Context-aware questions based on your recent entries
- **Private Sentiment & Theme Analysis**: On-device analysis of emotional trends and recurring themes
- **Insightful Reflection Summaries**: Weekly/monthly summaries of key themes and progress
- **Visual Dashboard**: Track emotional patterns and identify meaningful insights
- **100% Private**: All data stays on your device - no external servers

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Storage**: LocalStorage (client-side only)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📱 Usage

1. **Write Your First Entry**: Start by responding to the daily prompt
2. **View Insights**: Navigate to the Dashboard to see your emotional trends
3. **Reflect**: Check weekly/monthly summaries for patterns and insights

## 🔒 Privacy

All journal entries and analysis are stored locally in your browser's localStorage. No data is sent to external servers, ensuring complete privacy and security. Your thoughts remain yours.

## 📊 Key Features Explained

### Dynamic Prompts
The AI analyzes your recent entries to provide relevant, empathetic prompts. For example:
- If you've been writing about work stress, it might ask: "How did you find moments of calm today?"
- If you haven't written in a while, it welcomes you back with a gentle prompt

### Sentiment Analysis
Each entry is analyzed for emotional tone using keyword-based analysis (runs entirely on your device).

### Theme Detection
Automatically identifies recurring themes like:
- Work, Family, Relationships, Health, Creativity, Stress, Gratitude, Growth

### Reflection Summaries
Weekly and monthly summaries help you:
- See patterns in your emotions
- Identify what makes you feel good
- Understand your own growth journey

## 🏗️ Project Structure

```
journal-ai/
├── app/              # Next.js pages
├── components/        # React components
├── lib/              # Core logic (sentiment, prompts, storage)
├── types/            # TypeScript definitions
└── DESIGN.md         # Detailed design documentation
```

## 📝 Development

- **Linting**: `npm run lint`
- **Type Checking**: Built into Next.js build process

## 🎨 Design Philosophy

- **Empathetic**: Non-judgmental, supportive tone
- **Private**: Everything stays on your device
- **Intelligent**: Context-aware without being intrusive
- **Accessible**: Built with accessibility in mind

## 🔮 Future Enhancements

See `DESIGN.md` for detailed future enhancement plans including:
- Export functionality
- Advanced NLP with TensorFlow.js
- Cloud sync (opt-in)
- Multi-language support
- And more...

## 📄 License

This project is created for a hackathon submission.

## 🤝 Contributing

This is a hackathon project. Feel free to fork and extend it for your own use!

