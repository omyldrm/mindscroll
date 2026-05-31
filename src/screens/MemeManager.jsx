import { useRef, useState } from "react";
import { useApp } from "../context/AppContext";

const LIBRARY = [
  { url: "https://picsum.photos/seed/lib1/200/200", caption: "default pack #1" },
  { url: "https://picsum.photos/seed/lib2/200/200", caption: "default pack #2" },
  { url: "https://picsum.photos/seed/lib3/200/200", caption: "default pack #3" },
  { url: "https://picsum.photos/seed/lib4/200/200", caption: "default pack #4" },
  { url: "https://picsum.photos/seed/lib5/200/200", caption: "default pack #5" },
  { url: "https://picsum.photos/seed/lib6/200/200", caption: "default pack #6" },
];

export default function MemeManager({ onNavigate }) {
  const { memes, addMeme, toggleFav, deleteMeme, isPremium } = useApp();
  const fileRef = useRef();
  const [tab, setTab] = useState("mine"); // mine | library
  const [selected, setSelected] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const ok = addMeme({ url, caption: file.name.replace(/\.[^.]+$/, "") });
    if (!ok) alert("Free plan limit: 20 memes. Upgrade to Premium for unlimited storage.");
    e.target.value = "";
  };

  const tabs = ["mine", "library"];

  return (
    <div className="screen">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1>Meme Wall</h1>
          <p style={{ marginTop: 4, fontSize: ".85rem" }}>
            {isPremium ? "Unlimited" : `${memes.length} / 20`} memes stored
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => fileRef.current.click()}>
          + Upload
        </button>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileChange} />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "var(--bg2)", borderRadius: "var(--radius-sm)", padding: 4 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: "10px 0",
            borderRadius: "calc(var(--radius-sm) - 2px)",
            background: tab === t ? "var(--bg3)" : "transparent",
            border: "none", cursor: "pointer",
            color: tab === t ? "var(--accent)" : "var(--muted)",
            fontFamily: "var(--font)", fontWeight: 700, fontSize: ".85rem",
            textTransform: "capitalize",
          }}>{t === "mine" ? `My Memes (${memes.length})` : "Default Library"}</button>
        ))}
      </div>

      {/* My memes grid */}
      {tab === "mine" && (
        <>
          {memes.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">🖼️</div>
              <p>No memes yet. Upload one above or pick from the library.</p>
            </div>
          ) : (
            <div className="meme-grid">
              {memes.map(m => (
                <div
                  key={m.id}
                  className={`meme-cell ${m.fav ? "fav" : ""}`}
                  onClick={() => setSelected(selected?.id === m.id ? null : m)}
                >
                  <img src={m.url} alt={m.caption} loading="lazy" />
                  <div
                    className="meme-fav-star"
                    onClick={e => { e.stopPropagation(); toggleFav(m.id); }}
                  >
                    {m.fav ? "⭐" : "☆"}
                  </div>
                  {selected?.id === m.id && (
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "rgba(0,0,0,.75)",
                      display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center", gap: 8,
                    }}>
                      <button className="btn btn-sm btn-danger" onClick={e => { e.stopPropagation(); deleteMeme(m.id); setSelected(null); }}>
                        🗑 Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Library */}
      {tab === "library" && (
        <>
          <p style={{ marginBottom: 16, fontSize: ".85rem" }}>
            These are used as fallback when no meme is assigned to a rule.
            {!isPremium && " Upgrade to access 500+ memes."}
          </p>
          <div className="meme-grid">
            {LIBRARY.map((m, i) => (
              <div key={i} className="meme-cell">
                <img src={m.url} alt={m.caption} loading="lazy" />
                {!isPremium && i >= 3 && (
                  <div style={{
                    position: "absolute", inset: 0, background: "rgba(0,0,0,.7)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem",
                  }}>🔒</div>
                )}
              </div>
            ))}
          </div>
          {!isPremium && (
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <span className="badge badge-violet">✨ 497+ more in Premium</span>
            </div>
          )}
        </>
      )}

      {/* Detail panel for selected meme */}
      {selected && (
        <div className="card" style={{ marginTop: 20, display: "flex", gap: 12, alignItems: "center" }}>
          <img src={selected.url} alt="" style={{ width: 56, height: 56, borderRadius: "var(--radius-sm)", objectFit: "cover" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: ".9rem" }}>{selected.caption}</div>
            <div className="label" style={{ marginTop: 2 }}>{selected.fav ? "⭐ Favourite" : "Not a favourite"}</div>
          </div>
          <button className="btn btn-sm btn-ghost" onClick={() => toggleFav(selected.id)}>
            {selected.fav ? "Unfav" : "Fav ⭐"}
          </button>
        </div>
      )}
    </div>
  );
}
