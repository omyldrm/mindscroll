# mindscroll 📵

Digital habit & screen time management app — doomscrolling blocker with customisable meme lock screens.

## Stack

- **React 18** + Vite
- State: React Context (AppContext)
- Styling: CSS variables (`src/styles/globals.css`)
- No extra dependencies — runs out of the box

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root + routing (screen state)
├── context/
│   └── AppContext.jsx         # Global state: rules, memes, stats, lock
├── screens/
│   ├── Onboarding.jsx         # 3-slide onboarding flow
│   ├── Dashboard.jsx          # Home: summary, active rules, demo lock
│   ├── RuleCreator.jsx        # New rule: app picker, trigger type, X:Y ratio
│   ├── MemeManager.jsx        # Upload memes, gallery, free/premium library
│   ├── LockScreen.jsx         # The Wall: fullscreen meme + countdown
│   └── Stats.jsx              # Weekly chart, KPIs, badges, lock history
├── components/
│   ├── NavBar.jsx             # Bottom navigation bar
│   └── RuleCard.jsx           # Reusable rule row with toggle + delete
└── styles/
    └── globals.css            # Design tokens + all shared styles
```

## Team workflow

| Area              | Files to touch                              |
|-------------------|---------------------------------------------|
| Lock engine logic | `AppContext.jsx`, `LockScreen.jsx`          |
| Rule creation     | `RuleCreator.jsx`, `AppContext.jsx`         |
| Meme system       | `MemeManager.jsx`, `AppContext.jsx`         |
| Analytics/stats   | `Stats.jsx`, `AppContext.jsx`               |
| Design system     | `styles/globals.css`                        |

## Navigation

Routing is simple screen-state in `App.jsx`. To add a new screen:

1. Create `src/screens/YourScreen.jsx`
2. Import it in `App.jsx` and add a `case` to `renderScreen()`
3. Add a nav item to `NavBar.jsx` if needed

## Notes

- All data is currently in-memory (mock). Replace `AppContext.jsx` state with Firebase calls when ready.
- iOS: FamilyControls / DeviceActivity integration goes in the native shell.
- Android: UsageStatsManager + SYSTEM_ALERT_WINDOW integration goes in the native shell.
- This React app is the UI layer — it can be wrapped in a WebView or used as a Capacitor/Expo Web app during early prototyping.
