const NAV_ITEMS = [
  { id: "dashboard", icon: "🏠", label: "Home"   },
  { id: "rule",      icon: "⚙️", label: "Rules"  },
  { id: "meme",      icon: "🖼️", label: "Memes"  },
  { id: "stats",     icon: "📊", label: "Stats"  },
];

export default function NavBar({ active, onNavigate }) {
  return (
    <nav className="navbar">
      {NAV_ITEMS.map(item => (
        <button
          key={item.id}
          className={`nav-item ${active === item.id ? "active" : ""}`}
          onClick={() => onNavigate(item.id)}
          aria-label={item.label}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
