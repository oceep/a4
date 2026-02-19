import React from 'react';
import {
  Anchor,
  Bot,
  Compass,
  LifeBuoy,
  MessageCircle,
  Mic,
  Plus,
  Send,
  Sparkles,
  Waves,
} from 'lucide-react';

const suggestions = [
  {
    title: 'Draft a calm meditation plan',
    description: '7-day ocean-breathing routine for focus.',
    icon: Waves,
  },
  {
    title: 'Design a reef-friendly itinerary',
    description: 'Weekend coastal travel with low impact.',
    icon: Compass,
  },
  {
    title: 'Explain tides like I am 10',
    description: 'Simple science with playful metaphors.',
    icon: LifeBuoy,
  },
];

const activity = [
  { label: 'New Chat', icon: Plus },
  { label: 'Ocean plan for team retreat', icon: MessageCircle },
  { label: 'Translate reef research', icon: MessageCircle },
  { label: 'Summarize wave energy notes', icon: MessageCircle },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row">
          <aside className="hidden w-72 flex-col border-r border-white/5 bg-slate-950/80 p-6 lg:flex">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
                <Anchor className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">oceep</p>
                <p className="text-xs text-slate-400">Ocean intelligence assistant</p>
              </div>
            </div>

            <button className="mt-6 flex items-center justify-between rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-100">
              Start new current
              <Plus className="h-4 w-4" />
            </button>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Recent tides
              </p>
              <div className="mt-4 flex flex-col gap-3">
                {activity.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2 text-left text-sm text-slate-200 transition hover:bg-white/10"
                  >
                    <item.icon className="h-4 w-4 text-cyan-200" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-8">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-cyan-100">Tidewatch</p>
                <p className="mt-2 text-xs text-slate-400">
                  Oceep monitors your flow and suggests gentle breaks.
                </p>
                <button className="mt-4 w-full rounded-xl bg-cyan-500/20 px-3 py-2 text-xs font-semibold text-cyan-100">
                  Enable calm mode
                </button>
              </div>
            </div>
          </aside>

          <main className="flex flex-1 flex-col px-6 pb-10 pt-6 lg:px-10">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-semibold">Oceep</p>
                  <p className="text-sm text-slate-400">
                    Your ocean-inspired AI companion for calmer, clearer thinking.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                <Bot className="h-4 w-4 text-cyan-200" />
                Oceanic model · v1.0
              </div>
            </header>

            <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-cyan-950/60 p-8">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Deep focus mode</p>
                  <h1 className="mt-3 text-3xl font-semibold leading-tight text-white">
                    Ride the quiet tide.
                    <span className="block text-slate-300">Ask Oceep anything.</span>
                  </h1>
                </div>
                <button className="flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-5 py-2 text-sm font-semibold text-cyan-100">
                  <Waves className="h-4 w-4" />
                  Start guided flow
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-4">
                {suggestions.map((item) => (
                  <button
                    key={item.title}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 px-5 py-4 text-left transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-100">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                    <span className="ml-auto text-xs text-cyan-200 opacity-0 transition group-hover:opacity-100">
                      Dive in →
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-10 flex-1">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-cyan-200">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Oceep</p>
                    <p className="mt-2 text-sm text-slate-300">
                      The ocean never hurries, yet everything arrives. Share what you want to build,
                      learn, or calm today, and I will chart a gentle course.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-100">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">You</p>
                    <p className="mt-2 text-sm text-slate-300">
                      Give me a focused plan to ship my app this week with breaks and deep work.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-cyan-200">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Oceep</p>
                    <p className="mt-2 text-sm text-slate-300">
                      Absolutely. We will anchor your week in two deep-focus tides daily, each
                      followed by a recovery drift. I will lay out a plan with check-ins, hydration
                      reminders, and a lightweight retrospective at sunset.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <footer className="mt-8">
              <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
                  <Mic className="h-4 w-4 text-slate-400" />
                  <input
                    placeholder="Send a message to Oceep..."
                    className="w-full bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <button className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500/30 px-5 py-3 text-sm font-semibold text-cyan-100">
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">
                Oceep keeps your chats private and rides only on your local tide.
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
