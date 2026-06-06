import { useState } from "react";
import Introduction from "./tabs/Introduction";
import Methodology from "./tabs/Methodology";
import InteractiveDashboard from "./tabs/InteractiveDashboard";
import HistoricalAnalysis from "./tabs/HistoricalAnalysis";

const TABS = [
  { id: "intro", label: "Introduction" },
  { id: "method", label: "Methodology" },
  { id: "dashboard", label: "Dashboard" },
  { id: "history", label: "Historical Analysis" },
] as const;

type TabId = typeof TABS[number]["id"];

interface DashboardProps {
  onBack: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>("intro");

  return (
    <div>
      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(11, 12, 16, 0.6)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
          padding: "0.6rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={onBack}
          style={{
            color: "#444",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "0.8rem",
            letterSpacing: "0.05em",
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#d4af37")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#444")}
        >
          ← Back
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span
            style={{
              color: "#d4af37",
              fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
              fontSize: "1rem",
              letterSpacing: "0.15em",
              fontWeight: 300,
            }}
          >
            Joseon Economic Estimation
          </span>
          <span
            style={{
              backgroundColor: "rgba(212,175,55,0.12)",
              color: "#d4af37",
              fontSize: "0.65rem",
              padding: "0.15rem 0.5rem",
              borderRadius: "3px",
              border: "1px solid rgba(212,175,55,0.3)",
              letterSpacing: "0.1em",
            }}
          >
            1639–1800
          </span>
        </div>

        <div style={{ width: "5rem" }} />
      </header>

      {/* Centered tab nav */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "0.3rem 1.5rem",
          marginTop: "1rem",
          marginBottom: "0.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "3rem",
            backgroundColor: "rgba(11, 12, 16, 0.35)",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "14px",
            padding: "0.3rem 2rem",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.75rem 0",
                fontSize: "1rem",
                fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
                fontWeight: 300,
                letterSpacing: "0.04em",
                color: activeTab === tab.id ? "#ffffff" : "#666",
                textShadow:
                  activeTab === tab.id
                    ? "0 0 10px rgba(255,255,255,0.4)"
                    : "none",
                transition: "color 0.3s, text-shadow 0.3s, transform 0.3s",
                transform: "translateY(0)",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.color = "#d4af37";
                  e.currentTarget.style.textShadow =
                    "0 0 10px #d4af37, 0 0 20px #d4af37";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.color = "#666";
                  e.currentTarget.style.textShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "2rem 1.5rem 4rem",
        }}
      >
        {activeTab === "intro" && <Introduction />}
        {activeTab === "method" && <Methodology />}
        {activeTab === "dashboard" && <InteractiveDashboard />}
        {activeTab === "history" && <HistoricalAnalysis />}
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "1.5rem 1rem",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          color: "#2a2a2a",
          fontSize: "0.7rem",
          letterSpacing: "0.14em",
        }}
      >
        DIGITAL HISTORY · JOSEON ECONOMIC QUANTIFICATION · 1639–1800
      </footer>
    </div>
  );
}
