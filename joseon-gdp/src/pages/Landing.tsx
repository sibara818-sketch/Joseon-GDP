import { motion } from "framer-motion";

interface LandingProps {
  onEnter: () => void;
}

export default function Landing({ onEnter }: LandingProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)",
            marginBottom: "2.5rem",
          }}
        />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          style={{
            fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
            color: "#ffffff",
            letterSpacing: "0.25em",
            fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
            fontWeight: 300,
            textShadow: "0 0 30px rgba(255,255,255,0.15)",
            marginBottom: "0.5rem",
          }}
        >
          Joseon Economic Estimation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            color: "#d4af37",
            fontSize: "clamp(0.9rem, 1.8vw, 1.3rem)",
            letterSpacing: "0.12em",
            fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
            fontWeight: 300,
            marginTop: "0.5rem",
            marginBottom: "0.75rem",
          }}
        >
          Reconstructing 17th–18th Century Economic Fluctuations through Data
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{ color: "#444", fontSize: "0.8rem", letterSpacing: "0.2em", marginBottom: "3.5rem" }}
        >
          1639 — 1800
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)",
            marginBottom: "3.5rem",
          }}
        />

        <motion.button
          onClick={onEnter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          whileHover={{
            backgroundColor: "#d4af37",
            color: "#0b0c10",
            boxShadow: "0 0 18px rgba(212,175,55,0.7)",
          }}
          whileTap={{ scale: 0.97 }}
          style={{
            backgroundColor: "rgba(212, 175, 55, 0.08)",
            color: "#d4af37",
            border: "1px solid #d4af37",
            borderRadius: "30px",
            padding: "0.75rem 2.5rem",
            fontSize: "0.95rem",
            fontWeight: 300,
            letterSpacing: "0.18em",
            cursor: "pointer",
            fontFamily: "'Gowun Batang', 'Malgun Gothic', Georgia, serif",
            transition: "background-color 0.3s, color 0.3s, box-shadow 0.3s",
          }}
        >
          Explore
        </motion.button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1, delay: 2 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          color: "#555",
          fontSize: "0.7rem",
          letterSpacing: "0.18em",
        }}
      >
        DIGITAL HISTORY · ECONOMIC QUANTIFICATION
      </motion.p>
    </div>
  );
}
