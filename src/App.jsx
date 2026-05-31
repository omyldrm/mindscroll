import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Onboarding from "./screens/Onboarding";
import Dashboard from "./screens/Dashboard";
import RuleCreator from "./screens/RuleCreator";
import MemeManager from "./screens/MemeManager";
import LockScreen from "./screens/LockScreen";
import Stats from "./screens/Stats";
import NavBar from "./components/NavBar";
import "./styles/globals.css";

export default function App() {
  const [screen, setScreen] = useState("onboarding"); // onboarding | dashboard | rule | meme | lock | stats
  const [onboardingDone, setOnboardingDone] = useState(false);

  const handleOnboardingComplete = () => {
    setOnboardingDone(true);
    setScreen("dashboard");
  };

  if (!onboardingDone && screen === "onboarding") {
    return (
      <AppProvider>
        <Onboarding onComplete={handleOnboardingComplete} />
      </AppProvider>
    );
  }

  const renderScreen = () => {
    switch (screen) {
      case "dashboard": return <Dashboard onNavigate={setScreen} />;
      case "rule":      return <RuleCreator onNavigate={setScreen} />;
      case "meme":      return <MemeManager onNavigate={setScreen} />;
      case "lock":      return <LockScreen onNavigate={setScreen} />;
      case "stats":     return <Stats onNavigate={setScreen} />;
      default:          return <Dashboard onNavigate={setScreen} />;
    }
  };

  return (
    <AppProvider>
      <div className="app-shell">
        <main className="app-main">
          {renderScreen()}
        </main>
        <NavBar active={screen} onNavigate={setScreen} />
      </div>
    </AppProvider>
  );
}
