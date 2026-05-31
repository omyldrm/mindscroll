import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

const BREAK_TIPS = [
  "🌬️ Take 4 slow breaths. In for 4, hold for 4, out for 4.",
  "💧 Go drink some water. Seriously.",
  "🦵 Stand up. Stretch your legs. You've been sitting too long.",
  "👀 Look at something 20m away for 20 seconds.",
  "✍️ What's one thing you wanted to do today?",
];

export default function LockScreen({ onNavigate }) {
  const { activeLock, releaseLock, memes } = useApp();

  // Use provided lock or demo values
  const lock = activeLock || { app: "Instagram", icon: "📸", lockSeconds: 15, memeId: null };
  const meme = memes.find(m => m.id === lock.memeId) || memes[0];
  const tip = BREAK_TIPS[Math.floor(Math.random() * BREAK_TIPS.length)];

  const [seconds, setSeconds] = useState(lock.lockSeconds ?? 15);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (seconds <= 0) { setDone(true); return; }
    const t = setInterval(() => setSeconds(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const handleDone = () => {
    releaseLock();
    onNavigate("dashboard");
  };

  const progressPct = done ? 100 : ((lock.lockSeconds - seconds) / lock.lockSeconds) * 100;

  return (
    <div className="lock-overlay">
      {/* Meme */}
      {meme ? (
        <div style={{ width: "100%", flex: 1, position: "relative", overflow: "hidden" }}>
          <img
            src={meme.url}
            alt=""
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              filter: done ? "none" : "brightness(.75)",
              transition: "filter .5s",
            }}
          />
          {/* Gradient overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,.9) 100%)",
          }} />

          {/* App label */}
          <div style={{
            position: "absolute", top: 20, left: 20,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ fontSize: "1.5rem" }}>{lock.icon}</span>
            <span style={{
              fontFamily: "var(--mono)", fontSize: ".75rem", color: "rgba(255,255,255,.7)",
              background: "rgba(0,0,0,.4)", padding: "4px 10px", borderRadius: "99px",
            }}>
              {lock.app} · The Wall
            </span>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8rem" }}>
          📵
        </div>
      )}

      {/* Bottom panel */}
      <div style={{
        width: "100%", padding: "24px 24px 40px",
        background: "#000", display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
      }}>
        {!done ? (
          <>
            {/* Countdown */}
            <div className="lock-countdown">
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
            </div>

            {/* Progress bar */}
            <div style={{
              width: "100%", height: 4, background: "rgba(255,255,255,.1)",
              borderRadius: "99px", overflow: "hidden",
            }}>
              <div style={{
                height: "100%", background: "var(--accent2)",
                width: `${progressPct}%`, borderRadius: "99px",
                transition: "width 1s linear",
                boxShadow: "0 0 8px var(--accent2)",
              }} />
            </div>

            {/* Break tip */}
            <div style={{
              background: "rgba(255,255,255,.05)", borderRadius: "var(--radius-sm)",
              padding: "12px 16px", width: "100%",
              fontSize: ".88rem", color: "rgba(255,255,255,.7)", textAlign: "center", lineHeight: 1.5,
            }}>
              {tip}
            </div>

            {/* Caption */}
            {meme?.caption && (
              <div className="lock-caption">"{meme.caption}"</div>
            )}
          </>
        ) : (
          /* Done state */
          <div style={{ textAlign: "center", animation: "fadeUp .4s ease" }}>
            <div style={{ fontSize: "3rem", marginBottom: 12 }}>✅</div>
            <h2 style={{ marginBottom: 8, color: "var(--accent)" }}>Break complete!</h2>
            <p style={{ fontSize: ".9rem", marginBottom: 24 }}>
              You just saved {Math.ceil((lock.lockSeconds || 15) / 60)} minute{lock.lockSeconds > 60 ? "s" : ""} of mindless scrolling.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => {
                // simulate share
                alert("Share feature: would open native share sheet");
              }}>
                📤 Share meme
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleDone}>
                Back to app
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
