import { useApp } from "../context/AppContext";

export default function RuleCard({ rule }) {
  const { updateRule, deleteRule } = useApp();

  return (
    <div className="rule-card">
      <div className="rule-app-icon">{rule.icon}</div>
      <div className="rule-info">
        <div style={{ fontWeight: 700, marginBottom: 2 }}>{rule.appName}</div>
        <div className="rule-ratio">
          {rule.triggerType === "ratio" || !rule.triggerType
            ? `${rule.activeMinutes}m → 🔒 ${rule.lockMinutes}m`
            : rule.triggerType === "opens"
            ? `🔒 after ${rule.openCount} opens`
            : rule.triggerType === "daily"
            ? `🔒 after ${rule.dailyLimit}m/day`
            : "⏰ Scheduled lock"}
        </div>
        <div className="rule-triggers">🔒 {rule.triggerCount}× triggered</div>
      </div>

      {/* Toggle */}
      <label className="toggle" title={rule.enabled ? "Disable" : "Enable"}>
        <input
          type="checkbox"
          checked={rule.enabled}
          onChange={e => updateRule(rule.id, { enabled: e.target.checked })}
        />
        <div className="toggle-track" />
        <div className="toggle-thumb" />
      </label>

      {/* Delete */}
      <button
        onClick={() => deleteRule(rule.id)}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "var(--muted)", fontSize: "1.1rem", padding: "4px",
          marginLeft: 4, transition: "color .2s",
        }}
        onMouseEnter={e => e.currentTarget.style.color = "var(--accent2)"}
        onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
        title="Delete rule"
      >
        ✕
      </button>
    </div>
  );
}
