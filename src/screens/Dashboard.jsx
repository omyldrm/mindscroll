import { useApp } from "../context/AppContext";
import RuleCard from "../components/RuleCard";

export default function Dashboard({ onNavigate }) {
  const { rules, stats, triggerLock, memes, isPremium } = useApp();

  const todayH = Math.floor(stats.todayScreenTime / 60);
  const todayM = stats.todayScreenTime % 60;

  const demoLock = () => {
    const m = memes[0];
    triggerLock({ app: "Instagram", icon: "📸", lockSeconds: 15, memeId: m?.id });
    onNavigate("lock");
  };

  return (
    <div className="screen">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div className="label">Good morning</div>
        <h1 style={{ marginTop: 4 }}>
          Your Wall <span style={{ color: "var(--accent)" }}>is ready.</span>
        </h1>
      </div>

      {/* Today's summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { val: `${todayH}h ${todayM}m`, label: "screen time", color: "var(--accent2)" },
          { val: stats.totalBlocked,       label: "blocked",     color: "var(--accent)"  },
          { val: `${stats.streak}🔥`,      label: "day streak",  color: "var(--accent3)" },
        ].map(({ val, label, color }) => (
          <div key={label} className="card" style={{ textAlign: "center", padding: "14px 8px" }}>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, color }}>{val}</div>
            <div className="label" style={{ marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Demo lock button */}
      <button className="btn btn-danger btn-full" style={{ marginBottom: 24 }} onClick={demoLock}>
        🔒 Demo: Trigger Lock Screen
      </button>

      {/* Active Rules */}
      <div className="section-header">
        <h2>Active Rules</h2>
        <button className="btn btn-sm btn-ghost" onClick={() => onNavigate("rule")}>+ New rule</button>
      </div>

      {rules.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🎯</div>
          <p>No rules yet. Add your first one!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {rules.map(rule => <RuleCard key={rule.id} rule={rule} />)}
        </div>
      )}

      {/* Premium upsell */}
      {!isPremium && (
        <div className="card" style={{ marginTop: 24, border: "1.5px solid rgba(123,92,255,.3)", background: "rgba(123,92,255,.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Go Premium ✨</div>
              <p style={{ fontSize: ".82rem" }}>Unlimited rules, GIFs & advanced stats</p>
            </div>
            <div>
              <div style={{ color: "var(--accent3)", fontWeight: 800, fontSize: "1.1rem" }}>$2.99</div>
              <div className="label">/month</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
