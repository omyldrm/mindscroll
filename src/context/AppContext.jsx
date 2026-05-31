import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

const INITIAL_RULES = [
  { id: "r1", appName: "Instagram", icon: "📸", activeMinutes: 30, lockMinutes: 5, enabled: true, triggerCount: 12 },
  { id: "r2", appName: "TikTok",    icon: "🎵", activeMinutes: 20, lockMinutes: 3, enabled: true, triggerCount: 8  },
];

const INITIAL_MEMES = [
  { id: "m1", url: "https://picsum.photos/seed/meme1/400/400", caption: "get off your phone lol", fav: true  },
  { id: "m2", url: "https://picsum.photos/seed/meme2/400/400", caption: "BRUH MOMENT",           fav: false },
  { id: "m3", url: "https://picsum.photos/seed/meme3/400/400", caption: "touch grass",           fav: true  },
];

const INITIAL_STATS = {
  todayScreenTime: 142,    // minutes
  weekScreenTime: [98, 134, 112, 160, 142, 88, 142], // last 7 days
  totalBlocked: 147,
  savedMinutes: 312,
  streak: 7,
  badges: ["7-day streak", "First block", "5 memes uploaded"],
  history: [
    { ts: "2026-05-31 09:14", app: "Instagram", duration: 5 },
    { ts: "2026-05-31 11:02", app: "TikTok",    duration: 3 },
    { ts: "2026-05-31 14:55", app: "Instagram", duration: 5 },
  ],
};

export function AppProvider({ children }) {
  const [rules,  setRules]  = useState(INITIAL_RULES);
  const [memes,  setMemes]  = useState(INITIAL_MEMES);
  const [stats,  setStats]  = useState(INITIAL_STATS);
  const [activeLock, setActiveLock] = useState(null); // { app, icon, lockSeconds, memeId }
  const [isPremium, setIsPremium] = useState(false);

  // Simulate a lock trigger after 8s on first load (demo only)
  useEffect(() => {
    const t = setTimeout(() => {
      // Uncomment to auto-trigger demo lock on load:
      // triggerLock({ app: "Instagram", icon: "📸", lockSeconds: 15, memeId: "m1" });
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  const addRule = (rule) => setRules(prev => [...prev, { ...rule, id: `r${Date.now()}`, triggerCount: 0 }]);
  const updateRule = (id, patch) => setRules(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r));
  const deleteRule = (id) => setRules(prev => prev.filter(r => r.id !== id));

  const addMeme = (meme) => {
    if (!isPremium && memes.length >= 20) return false; // free tier limit
    setMemes(prev => [...prev, { ...meme, id: `m${Date.now()}`, fav: false }]);
    return true;
  };
  const toggleFav = (id) => setMemes(prev => prev.map(m => m.id === id ? { ...m, fav: !m.fav } : m));
  const deleteMeme = (id) => setMemes(prev => prev.filter(m => m.id !== id));

  const triggerLock = (lockData) => setActiveLock(lockData);
  const releaseLock = () => {
    setActiveLock(null);
    setStats(prev => ({
      ...prev,
      totalBlocked: prev.totalBlocked + 1,
      savedMinutes: prev.savedMinutes + (activeLock?.lockSeconds ? Math.round(activeLock.lockSeconds / 60) : 5),
    }));
  };

  return (
    <AppContext.Provider value={{
      rules, addRule, updateRule, deleteRule,
      memes, addMeme, toggleFav, deleteMeme,
      stats, setStats,
      activeLock, triggerLock, releaseLock,
      isPremium, setIsPremium,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};
