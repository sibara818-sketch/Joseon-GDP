import { motion } from "framer-motion";

export default function Introduction() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div>
        <h2 style={{ fontSize: "1.55rem", marginBottom: "0.5rem" }}>
          Digital History: Quantifying the Past Economy
        </h2>
        <div style={{ height: "1px", background: "linear-gradient(90deg, rgba(212,175,55,0.6) 0%, transparent 60%)" }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card" style={{ padding: "1.75rem" }}>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>Research Background</h3>
          <p style={{ color: "#c5c6c7", lineHeight: "1.9", fontSize: "0.93rem" }}>
            Traditional historical narratives rely heavily on textual sources. Yet understanding
            the economic transformations of the Joseon period — from Injo (1639) to Jeongjo (1800)
            — through text alone has clear limitations.
          </p>
          <p style={{ color: "#c5c6c7", lineHeight: "1.9", fontSize: "0.93rem", marginTop: "1rem" }}>
            This project connects scattered{" "}
            <strong style={{ color: "#d4af37", fontWeight: 500 }}>
              primary-source data nodes (population, rice price, coin circulation, cultivated land)
            </strong>{" "}
            into a mathematical network to estimate the real Gross Domestic Product of late Joseon.
          </p>
        </div>

        <div className="glass-card" style={{ padding: "1.75rem" }}>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>Key Objectives</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              {
                title: "Handling Missing Data",
                body: "Three distinct estimation models (Model 1, 2, 3) are applied according to the availability of primary-source data for each era.",
              },
              {
                title: "Separating Nominal from Real",
                body: "A deflator is applied to remove the monetary illusion caused by rice price fluctuations, isolating genuine output growth.",
              },
              {
                title: "Proving Historical Causality",
                body: "The quantitative impact of key policies — such as the circulation of Sangpyeong Tongbo coins (Sukjong era) and the Sinhae Free Commerce Reform (Jeongjo era) — on non-agricultural sector growth is demonstrated empirically.",
              },
            ].map((item) => (
              <li
                key={item.title}
                style={{
                  marginBottom: "1rem",
                  paddingLeft: "1rem",
                  borderLeft: "2px solid rgba(212,175,55,0.5)",
                }}
              >
                <strong style={{ color: "#d4af37", fontWeight: 500, fontSize: "0.88rem" }}>
                  {item.title}:
                </strong>{" "}
                <span style={{ color: "#c5c6c7", fontSize: "0.88rem", lineHeight: "1.7" }}>{item.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Analysis Period", value: "1639–1800", sub: "162 years" },
          { label: "Data Points", value: "162", sub: "annual" },
          { label: "Estimation Models", value: "3 Stages", sub: "by era" },
          { label: "Key Variables", value: "6 Types", sub: "economic indicators" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-card"
            style={{ padding: "1.25rem", textAlign: "center" }}
          >
            <div style={{ color: "#d4af37", fontSize: "1.65rem", fontWeight: 600, letterSpacing: "0.03em" }}>
              {stat.value}
            </div>
            <div style={{ color: "#c5c6c7", fontSize: "0.78rem", marginTop: "0.3rem" }}>{stat.label}</div>
            <div style={{ color: "#555", fontSize: "0.72rem" }}>{stat.sub}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
