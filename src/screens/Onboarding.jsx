import { useState } from "react";

const SLIDES = [
  {
    emoji: "📵",
    title: "Every scroll has an end.",
    body: "Mindscroll watches how long you doom-scroll — then hits the brakes automatically.",
    accent: "#c8ff00",
  },
  {
    emoji: "🔒",
    title: "The Wall hits different.",
    body: "When time's up, your own memes fill the screen. No skip. No swipe. Just vibes — and a countdown.",
    accent: "#ff4e8b",
  },
  {
    emoji: "🏆",
    title: "Track your recovery.",
    body: "Streaks, saved minutes, badges. Watch yourself actually get better at this.",
    accent: "#7b5cff",
  },
];

export default function Onboarding({ onComplete }) {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];
  const isLast = slide === SLIDES.length - 1;

  const next = () => {
    if (isLast) onComplete();
    else setSlide(s => s + 1);
  };

  return (
    <div className="onboarding">
      {/* Slide */}
      <div className="onboarding-slide" key={slide} style={{ animation: "fadeUp .35s ease both" }}>
        {/* Glow bg */}
        <div style={{
          position: "absolute", width: 300, height: 300, borderRadius: "50%",
          background: current.accent, opacity: .08, filter: "blur(80px)",
          pointerEvents: "none",
        }} />

        <div className="onboarding-emoji">{current.emoji}</div>

        <div>
          <h1 style={{ fontSize: "1.85rem", marginBottom: 12 }}>{current.title}</h1>
          <p style={{ fontSize: "1rem", maxWidth: 280, margin: "0 auto" }}>{current.body}</p>
        </div>

        {/* Permission hint on last slide */}
        {isLast && (
          <div className="card" style={{ width: "100%", marginTop: 8 }}>
            <p className="label" style={{ marginBottom: 8 }}>we'll ask for</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["📷 Photos — to upload your memes", "🔔 Notifications — to trigger locks", "📊 Screen Time — to count usage"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".88rem", color: "var(--text)" }}>
                  <span style={{ fontSize: "1.1rem" }}>{item.split(" ")[0]}</span>
                  <span style={{ color: "var(--muted)" }}>{item.slice(item.indexOf(" ") + 1)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dots */}
      <div className="onboarding-dots">
        {SLIDES.map((_, i) => (
          <div key={i} className={`onboarding-dot ${i === slide ? "active" : ""}`}
            style={i === slide ? { background: current.accent } : {}}
          />
        ))}
      </div>

      {/* Footer CTA */}
      <div className="onboarding-foot">
        {slide > 0 && (
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setSlide(s => s - 1)}>
            Back
          </button>
        )}
        <button
          className="btn btn-primary"
          style={{ flex: 1, background: current.accent }}
          onClick={next}
        >
          {isLast ? "Let's go 🚀" : "Next"}
        </button>
      </div>
    </div>
  );
}
