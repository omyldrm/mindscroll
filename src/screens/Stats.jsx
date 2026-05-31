import { useApp } from "../context/AppContext";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Stats({ onNavigate }) {
  const { stats, rules } = useApp();

  const maxTime = Math.max(...stats.weekScreenTime, 1);
  const totalH = Math.floor(stats.todayScreenTime / 60);
  const totalM = stats.todayScreenTime % 60;

  return (
    <div className="screen">
      <h1 style={{ marginBottom: 6 }}>Your Stats</h1>
      <p style={{ marginBottom: 28 }}>How you've been doing this week.</p>

      {/* Today summary */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="label" style={{ marginBottom: 12 }}>Today's screen time</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontSize: "3rem", fontWeight: 800, color: "var(--accent2)" }}>{totalH}h</span>
          <span style={{ fontSize: "2rem", fontWeight: 700, color: "var(--muted)" }}>{totalM}m</span>
        </div>
        <div className="stat-bar-track" style={{ marginTop: 10 }}>
          <div className="stat-bar-fill" style={{ width: `${Math.min(stats.todayScreenTime / 240 * 100, 100)}%` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span className="label">0h</span>
          <span className="label">Goal: 2h</span>
          <span className="label">4h</span>
        </div>
      </div>

      {/* Weekly bars */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="label" style={{ marginBottom: 12 }}>This week (minutes/day)</div>
        <div className="week-bars">
          {stats.weekScreenTime.map((min, i) => {
            const heightPct = (min / maxTime) * 100;
            const isToday = i === 6;
            return (
              <div key={i} className="week-bar-col">
                <div
                  className={`week-bar-fill ${isToday ? "today" : ""}`}
                  style={{ height: `${heightPct}%` }}
                />
                <div className="week-day">{DAYS[i]}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {[
          { val: stats.totalBlocked, label: "Total blocks",      icon: "🔒", color: "var(--accent2)" },
          { val: `${stats.savedMinutes}m`, label: "Minutes saved", icon: "⏱️", color: "var(--accent)"  },
          { val: `${stats.streak}🔥`,      label: "Day streak",   icon: "📅", color: "var(--accent3)" },
          { val: rules.filter(r=>r.enabled).length, label: "Active rules", icon: "⚙️", color: "var(--text)" },
        ].map(({ val, label, icon, color }) => (
          <div key={label} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: 4 }}>{icon}</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800, color }}>{val}</div>
            <div className="label" style={{ marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* App breakdown */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="label" style={{ marginBottom: 14 }}>App breakdown today</div>
        {rules.map(rule => {
          const est = Math.floor(stats.todayScreenTime * (rule.id === "r1" ? .45 : .3));
          const pct = (est / stats.todayScreenTime) * 100;
          return (
            <div key={rule.id} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: ".9rem" }}>{rule.icon} {rule.appName}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: ".8rem", color: "var(--muted)" }}>{est}m</span>
              </div>
              <div className="stat-bar-track">
                <div className="stat-bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Badges */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="label" style={{ marginBottom: 14 }}>Badges earned</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {stats.badges.map(b => (
            <span key={b} className="badge badge-green">{b}</span>
          ))}
        </div>
      </div>

      {/* History log */}
      <div className="card">
        <div className="label" style={{ marginBottom: 14 }}>Lock history today</div>
        {stats.history.length === 0 ? (
          <p style={{ fontSize: ".85rem" }}>No locks triggered yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {stats.history.map((h, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: ".9rem", fontWeight: 600 }}>{h.app}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: ".72rem", color: "var(--muted)" }}>{h.ts}</div>
                </div>
                <span className="badge badge-pink">{h.duration}m lock</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
