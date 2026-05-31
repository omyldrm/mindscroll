import { useState } from "react";
import { useApp } from "../context/AppContext";

const APP_OPTIONS = [
  { name: "Instagram", icon: "📸" },
  { name: "TikTok",    icon: "🎵" },
  { name: "YouTube",   icon: "▶️"  },
  { name: "Twitter/X", icon: "🐦" },
  { name: "Reddit",    icon: "🤖" },
  { name: "All apps",  icon: "📱" },
];

const TRIGGER_TYPES = [
  { id: "ratio",    label: "X:Y ratio",       desc: "X min active → Y min lock" },
  { id: "opens",    label: "App opens",        desc: "Lock after N opens" },
  { id: "daily",    label: "Daily limit",      desc: "Lock after N min/day" },
  { id: "schedule", label: "Time schedule",    desc: "Lock from HH:MM to HH:MM" },
];

export default function RuleCreator({ onNavigate }) {
  const { addRule, memes } = useApp();

  const [selectedApp,   setSelectedApp]   = useState(APP_OPTIONS[0]);
  const [triggerType,   setTriggerType]   = useState("ratio");
  const [activeMin,     setActiveMin]     = useState(30);
  const [lockMin,       setLockMin]       = useState(5);
  const [openCount,     setOpenCount]     = useState(10);
  const [dailyMin,      setDailyMin]      = useState(60);
  const [assignedMeme,  setAssignedMeme]  = useState(null);

  const save = () => {
    addRule({
      appName:      selectedApp.name,
      icon:         selectedApp.icon,
      triggerType,
      activeMinutes: activeMin,
      lockMinutes:   lockMin,
      openCount,
      dailyLimit:    dailyMin,
      memeId:        assignedMeme,
      enabled:       true,
    });
    onNavigate("dashboard");
  };

  return (
    <div className="screen">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }} onClick={() => onNavigate("dashboard")}>
        ← Back
      </button>
      <h1 style={{ marginBottom: 6 }}>New Rule</h1>
      <p style={{ marginBottom: 28 }}>Pick an app and set your limits.</p>

      {/* App selector */}
      <div className="label" style={{ marginBottom: 10 }}>Target app</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {APP_OPTIONS.map(app => (
          <button
            key={app.name}
            onClick={() => setSelectedApp(app)}
            style={{
              padding: "9px 14px", borderRadius: "var(--radius-sm)",
              border: `1.5px solid ${selectedApp.name === app.name ? "var(--accent)" : "var(--border)"}`,
              background: selectedApp.name === app.name ? "rgba(200,255,0,.08)" : "var(--bg2)",
              color: selectedApp.name === app.name ? "var(--accent)" : "var(--text)",
              fontFamily: "var(--font)", fontWeight: 600, fontSize: ".85rem",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
            }}
          >
            <span>{app.icon}</span> {app.name}
          </button>
        ))}
      </div>

      {/* Trigger type */}
      <div className="label" style={{ marginBottom: 10 }}>Trigger type</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
        {TRIGGER_TYPES.map(t => (
          <button
            key={t.id}
            onClick={() => setTriggerType(t.id)}
            className="card"
            style={{
              border: `1.5px solid ${triggerType === t.id ? "var(--accent)" : "var(--border)"}`,
              background: triggerType === t.id ? "rgba(200,255,0,.05)" : "var(--bg2)",
              textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, color: triggerType === t.id ? "var(--accent)" : "var(--text)" }}>{t.label}</div>
              <div style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: 2 }}>{t.desc}</div>
            </div>
            {triggerType === t.id && <span style={{ color: "var(--accent)", fontSize: "1.2rem" }}>✓</span>}
          </button>
        ))}
      </div>

      {/* Dynamic config */}
      {triggerType === "ratio" && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom: 16 }}>X : Y ratio</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 20 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "2.5rem", fontWeight: 700, color: "var(--text)" }}>{activeMin}</div>
              <div className="label">min active</div>
            </div>
            <div style={{ fontSize: "2rem", color: "var(--muted)" }}>→</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "2.5rem", fontWeight: 700, color: "var(--accent2)" }}>{lockMin}</div>
              <div className="label">min lock</div>
            </div>
          </div>
          <div className="label" style={{ marginBottom: 6 }}>Active time (X): {activeMin} min</div>
          <input type="range" className="slider" min={5} max={120} step={5} value={activeMin}
            onChange={e => setActiveMin(+e.target.value)} />
          <div className="label" style={{ margin: "16px 0 6px" }}>Lock time (Y): {lockMin} min</div>
          <input type="range" className="slider" min={1} max={30} step={1} value={lockMin}
            onChange={e => setLockMin(+e.target.value)} />
        </div>
      )}

      {triggerType === "opens" && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom: 10 }}>Lock after how many opens?</div>
          <input type="number" className="input" value={openCount}
            onChange={e => setOpenCount(+e.target.value)} min={1} max={50} />
        </div>
      )}

      {triggerType === "daily" && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom: 10 }}>Daily limit (minutes)</div>
          <input type="number" className="input" value={dailyMin}
            onChange={e => setDailyMin(+e.target.value)} min={5} max={480} />
        </div>
      )}

      {triggerType === "schedule" && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="label" style={{ marginBottom: 10 }}>Lock between these hours</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <input type="time" className="input" defaultValue="23:00" style={{ flex: 1 }} />
            <span style={{ color: "var(--muted)" }}>→</span>
            <input type="time" className="input" defaultValue="07:00" style={{ flex: 1 }} />
          </div>
        </div>
      )}

      {/* Meme assignment */}
      <div className="label" style={{ marginBottom: 10 }}>Assign meme <span style={{ color: "var(--muted)", fontStyle: "italic" }}>optional</span></div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 28 }}>
        <button
          onClick={() => setAssignedMeme(null)}
          style={{
            minWidth: 64, height: 64, borderRadius: "var(--radius-sm)",
            border: `2px solid ${!assignedMeme ? "var(--accent)" : "var(--border)"}`,
            background: "var(--bg3)", cursor: "pointer", fontSize: "1.5rem",
            flexShrink: 0,
          }}
        >🎲</button>
        {memes.map(m => (
          <div
            key={m.id}
            onClick={() => setAssignedMeme(m.id)}
            style={{
              minWidth: 64, height: 64, borderRadius: "var(--radius-sm)",
              overflow: "hidden", cursor: "pointer", flexShrink: 0,
              border: `2px solid ${assignedMeme === m.id ? "var(--accent)" : "transparent"}`,
            }}
          >
            <img src={m.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ))}
        <button
          onClick={() => {}} // would open meme manager / picker
          style={{
            minWidth: 64, height: 64, borderRadius: "var(--radius-sm)",
            border: "2px dashed var(--border)",
            background: "transparent", cursor: "pointer", fontSize: "1.3rem", color: "var(--muted)",
            flexShrink: 0,
          }}
        >+</button>
      </div>

      <button className="btn btn-primary btn-full" onClick={save}>
        Save Rule ✓
      </button>
    </div>
  );
}
