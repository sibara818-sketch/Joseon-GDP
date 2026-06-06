import { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { EXCEL_DATA } from "../../lib/excelData";

const KING_BANDS = [
  { label: "Injo", start: 1639, end: 1649, color: "rgba(110,158,207,0.08)" },
  { label: "Hyojong·Hyeonjong", start: 1650, end: 1674, color: "rgba(140,176,140,0.08)" },
  { label: "Sukjong", start: 1675, end: 1720, color: "rgba(212,175,55,0.08)" },
  { label: "Gyeongjong", start: 1721, end: 1724, color: "rgba(207,143,110,0.08)" },
  { label: "Yeongjo", start: 1725, end: 1776, color: "rgba(180,140,192,0.08)" },
  { label: "Jeongjo", start: 1777, end: 1800, color: "rgba(114,199,199,0.08)" },
];

const KEY_EVENTS = [
  { year: 1671, label: "Gyeongsin Famine" },
  { year: 1678, label: "Tongbo Coins" },
  { year: 1696, label: "Sinchang Famine" },
  { year: 1708, label: "Daedong Law" },
  { year: 1750, label: "Equal Tax Law" },
  { year: 1791, label: "Free Commerce" },
];

interface SeriesConfig {
  key: keyof typeof EXCEL_DATA[0];
  label: string;
  color: string;
  dashArray?: string;
  width?: number;
}

const ALL_SERIES: SeriesConfig[] = [
  { key: "totalReal",      label: "Total Real GDP",         color: "#d4af37",  width: 2.5 },
  { key: "agriReal",       label: "Agricultural Real GDP",  color: "#c5c6c7",  dashArray: "5 3", width: 2 },
  { key: "nonAgriReal",    label: "Non-Agri Real GDP",      color: "#72c7c7",  dashArray: "5 3", width: 2 },
  { key: "totalNominal",   label: "Total Nominal GDP",      color: "#e8852a",  dashArray: "3 3", width: 2 },
  { key: "agriNominal",    label: "Agricultural Nominal GDP", color: "#8cb08c", dashArray: "3 3", width: 1.5 },
  { key: "nonAgriNominal", label: "Non-Agri Nominal GDP",   color: "#b48cc0",  dashArray: "3 3", width: 1.5 },
];

const ANIM_DURATION_MS = 1800;

function fmt(v: number) {
  return `${(v / 10000).toFixed(0)} man nyang`;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(8,10,16,0.92)",
      border: "1px solid rgba(212,175,55,0.35)",
      borderRadius: 8,
      padding: "0.7rem 1rem",
      fontSize: "0.82rem",
      backdropFilter: "blur(10px)",
    }}>
      <p style={{ color: "#d4af37", fontWeight: 700, marginBottom: "0.4rem" }}>{label}</p>
      {payload.map((e: any) => (
        <p key={e.dataKey} style={{ color: e.stroke, margin: "0.15rem 0" }}>
          {e.name}: {fmt(e.value)}
        </p>
      ))}
    </div>
  );
}

function KingLabel(props: any) {
  const { viewBox, value, fill } = props;
  if (!viewBox) return null;
  const { x, width } = viewBox;
  return (
    <text x={x + width / 2} y={14} textAnchor="middle" fill={fill || "#888"} fontSize={10}>
      {value}
    </text>
  );
}

export default function InteractiveDashboard() {
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set(["totalReal"]));

  const [visibleCount, setVisibleCount] = useState(0);
  const animRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const total = EXCEL_DATA.length;

  useEffect(() => {
    setVisibleCount(0);
    startRef.current = null;

    const tick = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / ANIM_DURATION_MS, 1);
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setVisibleCount(Math.ceil(eased * total));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setVisibleCount(total);
      }
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [total]);

  const chartData = useMemo(
    () => EXCEL_DATA.slice(0, visibleCount).map(r => ({
      year: r.year,
      totalReal: r.totalReal,
      agriReal: r.agriReal,
      nonAgriReal: r.nonAgriReal,
      totalNominal: r.totalNominal,
      agriNominal: r.agriNominal,
      nonAgriNominal: r.nonAgriNominal,
    })),
    [visibleCount]
  );

  const activeSeries = ALL_SERIES.filter(s => activeKeys.has(s.key as string));

  const yMax = useMemo(() => {
    let max = 0;
    for (const row of EXCEL_DATA) {
      for (const s of activeSeries) {
        const v = row[s.key] as number;
        if (v > max) max = v;
      }
    }
    return Math.ceil(max / 10000000) * 10000000;
  }, [activeSeries]);

  const toggleKey = (key: string) => {
    setActiveKeys(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        if (key === "totalReal" || next.size === 1) return prev;
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const latestRow = EXCEL_DATA[EXCEL_DATA.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div>
        <h2 style={{ fontSize: "1.55rem", marginBottom: "0.5rem" }}>GDP Trend Visualization</h2>
        <div style={{ height: 1, background: "linear-gradient(90deg, rgba(212,175,55,0.6) 0%, transparent 60%)" }} />
      </div>

      {/* Series filter */}
      <div className="glass-card" style={{ padding: "1.1rem 1.4rem" }}>
        <p style={{ color: "#666", fontSize: "0.76rem", marginBottom: "0.6rem", letterSpacing: "0.05em" }}>
          Select GDP indicators to display (Total Real GDP is always shown)
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {ALL_SERIES.map(s => {
            const active = activeKeys.has(s.key as string);
            const locked = s.key === "totalReal";
            return (
              <button
                key={s.key as string}
                onClick={() => toggleKey(s.key as string)}
                style={{
                  padding: "0.28rem 0.9rem",
                  borderRadius: 20,
                  border: `1px solid ${active ? s.color : "rgba(255,255,255,0.07)"}`,
                  backgroundColor: active ? `${s.color}1a` : "transparent",
                  color: active ? s.color : "#555",
                  cursor: locked ? "default" : "pointer",
                  fontSize: "0.8rem",
                  fontWeight: active ? 600 : 400,
                  transition: "all 0.18s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                <span style={{
                  display: "inline-block",
                  width: 20,
                  height: 2,
                  background: active ? s.color : "#444",
                  borderRadius: 1,
                  ...(s.dashArray ? {
                    backgroundImage: `repeating-linear-gradient(90deg, ${active ? s.color : "#444"} 0, ${active ? s.color : "#444"} 5px, transparent 5px, transparent 8px)`,
                    background: "none",
                  } : {}),
                }} />
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main chart */}
      <div className="glass-card" style={{ padding: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <h3 style={{ fontSize: "0.92rem", fontFamily: "inherit", letterSpacing: "0.03em" }}>
            Annual GDP Trend (unit: man nyang) · 1639–1800
          </h3>
          {visibleCount < total && (
            <span style={{ color: "rgba(212,175,55,0.6)", fontSize: "0.75rem" }}>
              {EXCEL_DATA[visibleCount - 1]?.year ?? 1639} ▶
            </span>
          )}
        </div>

        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="year"
              stroke="#333"
              tick={{ fill: "#666", fontSize: 11 }}
              tickLine={false}
              interval={9}
            />
            <YAxis
              stroke="#333"
              tick={{ fill: "#666", fontSize: 11 }}
              tickLine={false}
              tickFormatter={v => `${(v / 10000).toFixed(0)}`}
              domain={[0, yMax]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: "#c5c6c7", fontSize: "0.8rem", paddingTop: "0.5rem" }}
              formatter={(value) => <span style={{ color: "#c5c6c7" }}>{value}</span>}
            />

            {KING_BANDS.map(b => (
              <ReferenceLine
                key={b.label + "-start"}
                x={b.start}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={1}
                label={<KingLabel value={b.label} fill={b.color.replace("0.08", "0.5")} />}
              />
            ))}

            {KEY_EVENTS.filter(e => chartData.some(d => d.year >= e.year)).map(e => (
              <ReferenceLine
                key={e.year}
                x={e.year}
                stroke="rgba(212,175,55,0.25)"
                strokeDasharray="4 4"
                label={{ value: e.label, position: "insideTopRight", fill: "rgba(212,175,55,0.55)", fontSize: 9 }}
              />
            ))}

            {activeSeries.map(s => (
              <Line
                key={s.key as string}
                type="monotone"
                dataKey={s.key as string}
                name={s.label}
                stroke={s.color}
                strokeWidth={s.width ?? 2}
                strokeDasharray={s.dashArray}
                dot={false}
                activeDot={{ r: 4, fill: s.color }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Analysis Period",
            value: "162 yrs",
            sub: "1639–1800",
            color: "#d4af37",
          },
          {
            label: "Final Total Real GDP",
            value: `${(latestRow.totalReal / 10000).toFixed(0)} man`,
            sub: "as of 1800",
            color: "#72c7c7",
          },
          {
            label: "Real GDP Growth",
            value: `+${((latestRow.totalReal / EXCEL_DATA[0].totalReal - 1) * 100).toFixed(0)}%`,
            sub: "vs. 1639",
            color: "#8cb08c",
          },
          {
            label: "Nominal–Real Gap",
            value: `${((latestRow.totalNominal / latestRow.totalReal - 1) * 100).toFixed(0)}%`,
            sub: "price inflation by 1800",
            color: "#e8852a",
          },
        ].map(stat => (
          <div key={stat.label} className="glass-card" style={{ padding: "1.2rem", textAlign: "center" }}>
            <div style={{ color: stat.color, fontSize: "1.4rem", fontWeight: 700 }}>{stat.value}</div>
            <div style={{ color: "#777", fontSize: "0.7rem", marginTop: "0.2rem" }}>{stat.sub}</div>
            <div style={{ color: "#444", fontSize: "0.69rem" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
