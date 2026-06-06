import { motion } from "framer-motion";
import LatexBlock from "../../components/LatexBlock";

export default function Methodology() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div>
        <h2 style={{ fontSize: "1.55rem", marginBottom: "0.5rem" }}>
          GDP Estimation Models
        </h2>
        <div style={{ height: "1px", background: "linear-gradient(90deg, rgba(212,175,55,0.6) 0%, transparent 60%)" }} />
      </div>

      <div className="glass-card" style={{ padding: "1.75rem" }}>
        <h3 style={{ fontSize: "1rem", marginBottom: "1.25rem" }}>
          1. Common Variables &amp; Constants
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-inner" style={{ padding: "1.25rem" }}>
            <p style={{ color: "#d4af37", fontSize: "0.83rem", fontWeight: 500, marginBottom: "0.75rem" }}>
              Population &amp; Rice Price
            </p>
            <LatexBlock block formula="P = \mathrm{Population}, \quad R = \mathrm{Rice\ Price}" />
            <p style={{ color: "#d4af37", fontSize: "0.83rem", fontWeight: 500, margin: "1rem 0 0.75rem" }}>
              Non-Agricultural Population Ratio &amp; Size
            </p>
            <LatexBlock block formula="s = 0.02 + 0.06 \cdot \frac{\log(1+M)}{\log 2}" />
            <LatexBlock block formula="P_{non} = P \cdot s" />
          </div>
          <div className="glass-inner" style={{ padding: "1.25rem" }}>
            <p style={{ color: "#d4af37", fontSize: "0.83rem", fontWeight: 500, marginBottom: "0.75rem" }}>
              Taxation &amp; Yield
            </p>
            <LatexBlock block formula="\mathrm{Tax} = 982000 \cdot \frac{16}{15} \cdot 4" />
            <div style={{ marginTop: "0.85rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
              {[
                { sym: "982,000", desc: "Average cultivated land area (gyeol)" },
                { sym: "16 / 15", desc: "Tax rate: 16 du per gyeol; 1 seok = 15 du" },
                { sym: "× 4", desc: "Price of 1 seok = 4 nyang" },
              ].map(({ sym, desc }) => (
                <div key={sym} style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
                  <span style={{
                    color: "#d4af37",
                    fontFamily: "monospace",
                    fontSize: "0.78rem",
                    minWidth: "4.2rem",
                    textAlign: "right",
                  }}>{sym}</span>
                  <span style={{ color: "#555", fontSize: "0.72rem" }}>—</span>
                  <span style={{ color: "#8a8e94", fontSize: "0.78rem" }}>{desc}</span>
                </div>
              ))}
            </div>
            <LatexBlock block formula="Y = \mathrm{Yield\ per\ Gyeol}, \quad L = \mathrm{Land\ Area}" />
          </div>
        </div>
      </div>

      <div>
        <h3 style={{ color: "#c5c6c7", fontSize: "0.95rem", marginBottom: "1rem", fontFamily: "inherit", letterSpacing: "0.03em" }}>
          2. Three-Stage Estimation Models by Era
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Model 1 */}
          <motion.div
            whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(102,179,255,0.1)" }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              backgroundColor: "rgba(13, 33, 55, 0.6)",
              border: "1px solid rgba(102,179,255,0.15)",
              borderRadius: "10px",
              padding: "1.5rem",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(13,33,55,0.8)",
                color: "#66b3ff",
                fontSize: "0.82rem",
                fontWeight: 600,
                padding: "0.35rem 0.75rem",
                borderRadius: "4px",
                marginBottom: "0.5rem",
                display: "inline-block",
                border: "1px solid rgba(102,179,255,0.2)",
              }}
            >
              Model 1 (1639–1709)
            </div>
            <p style={{ color: "#7ab3cc", fontSize: "0.78rem", marginBottom: "1rem" }}>
              Conditions: Wage index (✗) &nbsp; Land area (✗)
            </p>
            <LatexBlock block formula="\mathrm{GDP}_{agri} = 2 \cdot P \cdot 4 + \mathrm{Tax}" />
            <LatexBlock block formula="\mathrm{GDP}_{non} = P_{non} \cdot \mathrm{Wage} \cdot 12" />
          </motion.div>

          {/* Model 2 */}
          <motion.div
            whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(212,175,55,0.1)" }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              backgroundColor: "rgba(37, 30, 10, 0.6)",
              border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "10px",
              padding: "1.5rem",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(46,34,8,0.8)",
                color: "#d4af37",
                fontSize: "0.82rem",
                fontWeight: 600,
                padding: "0.35rem 0.75rem",
                borderRadius: "4px",
                marginBottom: "0.5rem",
                display: "inline-block",
                border: "1px solid rgba(212,175,55,0.25)",
              }}
            >
              Model 2 (1710–1743)
            </div>
            <p style={{ color: "#a88c50", fontSize: "0.78rem", marginBottom: "1rem" }}>
              Conditions: Wage index (✓) &nbsp; Land area (✗)
            </p>
            <LatexBlock block formula="\mathrm{GDP}_{agri} = 2 \cdot P \cdot R + \mathrm{Tax}" />
            <LatexBlock block formula="\mathrm{GDP}_{non} = P_{non} \cdot R \cdot W_r" />
          </motion.div>

          {/* Model 3 */}
          <motion.div
            whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(76,175,80,0.1)" }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              backgroundColor: "rgba(12, 30, 13, 0.6)",
              border: "1px solid rgba(76,175,80,0.15)",
              borderRadius: "10px",
              padding: "1.5rem",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(13,37,14,0.8)",
                color: "#4caf50",
                fontSize: "0.82rem",
                fontWeight: 600,
                padding: "0.35rem 0.75rem",
                borderRadius: "4px",
                marginBottom: "0.5rem",
                display: "inline-block",
                border: "1px solid rgba(76,175,80,0.2)",
              }}
            >
              Model 3 (1744–1800)
            </div>
            <p style={{ color: "#6aaa6e", fontSize: "0.78rem", marginBottom: "1rem" }}>
              Conditions: Wage index (✓) &nbsp; Land area (✓)
            </p>
            <LatexBlock block formula="\mathrm{GDP}_{agri} = L \cdot 1000 \cdot Y \cdot R" />
            <LatexBlock block formula="\mathrm{GDP}_{non} = P_{non} \cdot R \cdot W_r" />
          </motion.div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: "1.5rem" }}>
        <h3 style={{ fontSize: "0.95rem", marginBottom: "1rem", fontFamily: "inherit", letterSpacing: "0.03em", color: "#d4af37" }}>
          3. Real GDP Deflator
        </h3>
        <p style={{ color: "#c5c6c7", fontSize: "0.88rem", lineHeight: "1.85", marginBottom: "1rem" }}>
          The gap between nominal and real GDP is derived from rice price fluctuations. A base rice price of{" "}
          <LatexBlock formula="R_0 = 4" /> is used to eliminate the monetary illusion effect.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-inner" style={{ padding: "1rem" }}>
            <p style={{ color: "#888", fontSize: "0.78rem", marginBottom: "0.5rem" }}>Nominal GDP</p>
            <LatexBlock block formula="\mathrm{GDP}_{nom} = f(R_t)" />
            <p style={{ color: "#555", fontSize: "0.73rem" }}>Current-year rice price applied</p>
          </div>
          <div className="glass-inner" style={{ padding: "1rem" }}>
            <p style={{ color: "#888", fontSize: "0.78rem", marginBottom: "0.5rem" }}>Real GDP</p>
            <LatexBlock block formula="\mathrm{GDP}_{real} = f(R_0 = 4)" />
            <p style={{ color: "#555", fontSize: "0.73rem" }}>Fixed base price applied</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
