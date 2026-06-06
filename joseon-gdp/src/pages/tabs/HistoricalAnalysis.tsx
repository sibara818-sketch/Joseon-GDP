import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { EXCEL_DATA } from "../../lib/excelData";

interface KingData {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  model: string;
  modelColor: string;
  accentColor: string;
  shortDesc: string;
  description: string[];
}

const KINGS: KingData[] = [
  {
    id: "injo",
    name: "Injo",
    startYear: 1639,
    endYear: 1649,
    model: "Model 1",
    modelColor: "#66b3ff",
    accentColor: "#6e9ecf",
    shortDesc: "Post-War Recovery",
    description: [
      "The dataset begins in 1639, during the post-war recovery following the Japanese invasions (Imjin War) and the Manchu invasions (Byeongja War).",
      "With wage index and cadastral survey data unavailable, Model 1 conservatively estimates agricultural output using baseline population and a fixed tax constant.",
      "Commercial activity was negligible, with the non-agricultural population ratio (s) remaining at its baseline level of around 2%.",
      "GDP figures for this period are relatively low, reflecting population decline and widespread destruction of farmland caused by the wars.",
      "Early-period data instability — including deliberate underreporting of population to evade taxes — is embedded in these estimates.",
    ],
  },
  {
    id: "hyojong",
    name: "Hyojong · Hyeonjong",
    startYear: 1650,
    endYear: 1674,
    model: "Model 1",
    modelColor: "#66b3ff",
    accentColor: "#8cb08c",
    shortDesc: "Daedong Law Expansion",
    description: [
      "The Daedong Law was gradually extended across the country during this period, slowly laying the groundwork for a monetized distribution economy.",
      "Coin circulation (M) had not yet taken hold, keeping the non-agricultural population ratio (s) at baseline levels. Model 1 continues to apply.",
      "The spread of the Daedong Law standardized tax payments in rice and cloth, planting the seeds of a commodity-money economy.",
      "Population recovered steadily alongside post-war reconstruction, and agricultural productivity showed gradual improvement.",
      "The 1671 Gyeongsin Famine disrupted the rising GDP trend, producing a visible contraction in the data.",
    ],
  },
  {
    id: "sukjong",
    name: "Sukjong",
    startYear: 1675,
    endYear: 1720,
    model: "Model 1 → 2",
    modelColor: "#d4af37",
    accentColor: "#d4af37",
    shortDesc: "Coin Currency Turning Point",
    description: [
      "The widespread circulation of Sangpyeong Tongbo coins beginning in 1678 marks a pivotal turning point in Joseon commerce. Model 2 is applied from 1710 onward.",
      "Coin circulation (M) grew rapidly following a logarithmic curve, delivering a significant shock to the non-agricultural ratio (s).",
      "The divergence between nominal and real GDP begins in earnest during this reign. Rice price spikes following the Sinchang Famine of 1696 are visible in the data.",
      "Tongbo coin circulation accelerated long-distance trade and the capital accumulation of urban merchants, marking a decisive inflection point in Joseon commercial history.",
      "The shift to Model 2 in 1710 brings previously overestimated non-agricultural GDP back into a realistic range, representing a model-driven stabilization.",
    ],
  },
  {
    id: "gyeongjong",
    name: "Gyeongjong",
    startYear: 1721,
    endYear: 1724,
    model: "Model 2",
    modelColor: "#d4af37",
    accentColor: "#cf8f6e",
    shortDesc: "Monetized Economy Consolidation",
    description: [
      "Though the reign lasted only four years, commercial capital had accumulated and rice wage index data became available, enabling more precise estimation.",
      "With Model 2 fully established, the valuation of commercial transactions becomes more refined.",
      "The monetary economy settled into a complementary role alongside the agricultural economy, with non-agricultural GDP accounting for roughly 8% of total GDP.",
      "Despite the brevity of the reign, the cumulative effects of Sukjong's monetary reforms continue to register in economic indicators throughout this interval.",
    ],
  },
  {
    id: "yeongjo",
    name: "Yeongjo",
    startYear: 1725,
    endYear: 1776,
    model: "Model 2 → 3",
    modelColor: "#4caf50",
    accentColor: "#b48cc0",
    shortDesc: "Equal Tax Law · 52-Year Reign",
    description: [
      "Over a 52-year reign, the Equalized Tax Law (Gyunyeokbeop, 1750) halved the military cloth tax burden and stabilized the livelihoods of commoners.",
      "From 1744, cultivated land area data (L) became available, enabling the transition to Model 3 and producing more precise agricultural GDP estimates — a shift clearly visible in the data.",
      "GDP declined noticeably in 1755 (Naju Incident) and in 1762 (the death of Crown Prince Sado). While these political crises likely did not directly suppress output, administrative disruption may have introduced indirect effects on data quality and governance efficiency.",
      "Despite these dips, the reign achieved the highest total GDP on record, with Yeongjo credited for political stability through the Impartial Policy and meaningful economic and social reforms.",
    ],
  },
  {
    id: "jeongjo",
    name: "Jeongjo",
    startYear: 1777,
    endYear: 1800,
    model: "Model 3",
    modelColor: "#4caf50",
    accentColor: "#72c7c7",
    shortDesc: "Free Commerce Reform · Joseon Renaissance",
    description: [
      "The Sinhae Tong-gong reform of 1791 abolished the exclusive trading rights of the Six Licensed Stores, liberalizing commerce and representing the commercial apex of late Joseon.",
      "With Model 3 fully applied, all three data streams — land area (L), yield (Y), and rice wage index (W_r) — are available, enabling the most precise GDP estimates of any period.",
      "Non-agricultural GDP reaches its highest recorded share, with commercial capital growth increasingly driving real GDP expansion.",
      "Frequent fluctuations in total GDP are most strongly tied to changes in cultivated land area — a reminder that even in a commercially developing Joseon, agricultural variables such as climate and harvest yields remained the dominant determinants of output.",
    ],
  },
];

const KEY_EVENTS = [
  { year: 1671, label: "Gyeongsin Famine" },
  { year: 1678, label: "Tongbo Coins" },
  { year: 1696, label: "Sinchang Famine" },
  { year: 1708, label: "Daedong Law" },
  { year: 1750, label: "Equal Tax Law" },
  { year: 1791, label: "Free Commerce" },
];

function MiniTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "rgba(8,10,16,0.92)",
        border: "1px solid rgba(212,175,55,0.3)",
        borderRadius: 6,
        padding: "0.5rem 0.75rem",
        fontSize: "0.75rem",
        backdropFilter: "blur(8px)",
      }}
    >
      <p style={{ color: "#d4af37", fontWeight: 700, marginBottom: "0.2rem" }}>
        {label}
      </p>
      {payload.map((e: any) => (
        <p key={e.dataKey} style={{ color: e.stroke, margin: 0 }}>
          {(e.value / 10000).toFixed(0)} man nyang
        </p>
      ))}
    </div>
  );
}

interface DetailPanelProps {
  king: KingData;
  onClose: () => void;
}

function DetailPanel({ king, onClose }: DetailPanelProps) {
  const PADDING = 15;
  const domainStart = Math.max(1639, king.startYear - PADDING);
  const domainEnd = Math.min(1800, king.endYear + PADDING);

  const chartData = EXCEL_DATA.filter(
    (d) => d.year >= domainStart && d.year <= domainEnd,
  ).map((d) => ({ year: d.year, totalReal: d.totalReal }));

  const yVals = chartData.map((d) => d.totalReal);
  const yMin = Math.floor((Math.min(...yVals) * 0.92) / 1000000) * 1000000;
  const yMax = Math.ceil((Math.max(...yVals) * 1.05) / 1000000) * 1000000;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{
        background: "rgba(14, 18, 26, 0.85)",
        border: `1px solid ${king.accentColor}30`,
        borderRadius: 12,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        overflow: "hidden",
        marginTop: "1.5rem",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.5rem",
          borderBottom: `1px solid ${king.accentColor}20`,
          background: `linear-gradient(90deg, ${king.accentColor}12 0%, transparent 60%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span
            style={{
              color: king.accentColor,
              fontSize: "1.15rem",
              fontFamily: "'Gowun Batang', serif",
              fontWeight: 300,
              letterSpacing: "0.1em",
            }}
          >
            {king.name}
          </span>
          <span
            style={{
              background: `${king.modelColor}18`,
              color: king.modelColor,
              fontSize: "0.72rem",
              fontWeight: 600,
              padding: "0.2rem 0.6rem",
              borderRadius: 4,
              border: `1px solid ${king.modelColor}30`,
            }}
          >
            {king.model}
          </span>
          <span style={{ color: "#555", fontSize: "0.78rem" }}>
            {king.startYear}–{king.endYear}
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "50%",
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#888",
            fontSize: "0.85rem",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.12)";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.color = "#888";
          }}
        >
          ✕
        </button>
      </div>

      {/* Body: left chart + right description */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
        {/* Left: chart */}
        <div
          style={{
            padding: "1.25rem 1rem 1.25rem 1.25rem",
            borderRight: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <p
            style={{
              color: "#666",
              fontSize: "0.72rem",
              letterSpacing: "0.07em",
              marginBottom: "0.75rem",
            }}
          >
            Total Real GDP · {domainStart}–{domainEnd}
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={chartData}
              margin={{ top: 8, right: 10, bottom: 4, left: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
              />
              <XAxis
                dataKey="year"
                stroke="#333"
                tick={{ fill: "#666", fontSize: 10 }}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                stroke="#333"
                tick={{ fill: "#666", fontSize: 10 }}
                tickLine={false}
                tickFormatter={(v) => `${(v / 10000).toFixed(0)}`}
                domain={[yMin, yMax]}
                width={38}
              />
              <Tooltip content={<MiniTooltip />} />

              <ReferenceArea
                x1={king.startYear}
                x2={king.endYear}
                fill={`${king.accentColor}18`}
                strokeOpacity={0}
              />

              {KEY_EVENTS.filter(
                (e) => e.year >= domainStart && e.year <= domainEnd,
              ).map((e) => (
                <ReferenceLine
                  key={e.year}
                  x={e.year}
                  stroke="rgba(212,175,55,0.2)"
                  strokeDasharray="3 3"
                  label={{
                    value: e.label,
                    position: "insideTopRight",
                    fill: "rgba(212,175,55,0.45)",
                    fontSize: 9,
                  }}
                />
              ))}

              <Line
                type="monotone"
                dataKey="totalReal"
                stroke="rgba(197,198,199,0.2)"
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="totalReal"
                stroke={king.accentColor}
                strokeWidth={3}
                dot={false}
                isAnimationActive={true}
                animationDuration={800}
                data={chartData.map((d) => ({
                  ...d,
                  totalReal:
                    d.year >= king.startYear && d.year <= king.endYear
                      ? d.totalReal
                      : null,
                }))}
              />
            </LineChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "0.5rem",
            }}
          >
            <span
              style={{
                width: 24,
                height: 3,
                background: king.accentColor,
                borderRadius: 2,
                display: "inline-block",
              }}
            />
            <span style={{ color: "#666", fontSize: "0.7rem" }}>Reign period</span>
            <span
              style={{
                width: 24,
                height: 2,
                background: "rgba(197,198,199,0.3)",
                borderRadius: 2,
                display: "inline-block",
                marginLeft: "0.75rem",
              }}
            />
            <span style={{ color: "#555", fontSize: "0.7rem" }}>Surrounding period</span>
          </div>
        </div>

        {/* Right: description */}
        <div
          style={{
            padding: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginBottom: "0.25rem",
            }}
          >
            <span
              style={{
                background: "rgba(212,175,55,0.08)",
                color: "#d4af37",
                fontSize: "0.7rem",
                padding: "0.18rem 0.6rem",
                borderRadius: 3,
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              {king.endYear - king.startYear + 1}-year reign
            </span>
            <span
              style={{
                background: "rgba(255,255,255,0.04)",
                color: "#666",
                fontSize: "0.7rem",
                padding: "0.18rem 0.6rem",
                borderRadius: 3,
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {king.shortDesc}
            </span>
          </div>
          {king.description.map((para, i) => (
            <p
              key={i}
              style={{
                color: "#b8bcc0",
                fontSize: "0.855rem",
                lineHeight: 1.85,
                paddingLeft: "0.85rem",
                borderLeft: `2px solid ${king.accentColor}40`,
              }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function HistoricalAnalysis() {
  const [selectedKing, setSelectedKing] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setSelectedKing((prev) => (prev === id ? null : id));
  };

  const activeKing = KINGS.find((k) => k.id === selectedKing) ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h2 style={{ fontSize: "1.55rem", marginBottom: "0.5rem" }}>
          Economic Indicators by Reign
        </h2>
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, rgba(212,175,55,0.6) 0%, transparent 60%)",
          }}
        />
      </div>

      <p style={{ color: "#666", fontSize: "0.85rem", letterSpacing: "0.03em" }}>
        Click a king's card to explore the GDP trend and economic analysis for that reign.
      </p>

      {/* King card grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
        }}
      >
        {KINGS.map((king) => {
          const isActive = selectedKing === king.id;
          const avgGDP = EXCEL_DATA.filter(
            (d) => d.year >= king.startYear && d.year <= king.endYear,
          ).reduce((sum, d, _, arr) => sum + d.totalReal / arr.length, 0);

          return (
            <motion.button
              key={king.id}
              onClick={() => handleCardClick(king.id)}
              whileHover={{
                y: -3,
                boxShadow: `0 8px 28px ${king.accentColor}18`,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${king.accentColor}14 0%, rgba(14,18,26,0.8) 100%)`
                  : "rgba(20, 26, 36, 0.55)",
                border: `1px solid ${isActive ? king.accentColor + "50" : "rgba(255,255,255,0.07)"}`,
                borderRadius: 10,
                padding: "1.2rem 1.3rem",
                cursor: "pointer",
                textAlign: "left",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                transition: "background 0.25s, border-color 0.25s",
              }}
            >
              {/* Name */}
              <div
                style={{
                  color: isActive ? king.accentColor : "#c5c6c7",
                  fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
                  fontSize: "1.25rem",
                  fontWeight: 300,
                  letterSpacing: "0.12em",
                  marginBottom: "0.55rem",
                  transition: "color 0.25s",
                }}
              >
                {king.name}
              </div>

              {/* Reign period */}
              <div
                style={{
                  color: "#666",
                  fontSize: "0.76rem",
                  letterSpacing: "0.05em",
                  marginBottom: "0.4rem",
                }}
              >
                {king.startYear}–{king.endYear}
                <span style={{ marginLeft: "0.4rem", color: "#444" }}>
                  ({king.endYear - king.startYear + 1} yrs)
                </span>
              </div>

              {/* Model badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "0.65rem",
                }}
              >
                <span
                  style={{
                    background: `${king.modelColor}14`,
                    color: king.modelColor,
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    padding: "0.18rem 0.55rem",
                    borderRadius: 3,
                    border: `1px solid ${king.modelColor}28`,
                  }}
                >
                  {king.model}
                </span>
                <span style={{ color: "#555", fontSize: "0.7rem" }}>
                  avg {(avgGDP / 10000).toFixed(0)} man nyang
                </span>
              </div>

              {isActive && (
                <div
                  style={{
                    marginTop: "0.75rem",
                    height: 1,
                    background: `linear-gradient(90deg, ${king.accentColor} 0%, transparent 80%)`,
                    borderRadius: 1,
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Detail panel */}
      <AnimatePresence mode="wait">
        {activeKing && (
          <DetailPanel
            key={activeKing.id}
            king={activeKing}
            onClose={() => setSelectedKing(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
