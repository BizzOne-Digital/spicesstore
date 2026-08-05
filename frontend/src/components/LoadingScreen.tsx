import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "#FDF6EC",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem",
          }}
        >
          <motion.img
            src="/logo.png"
            alt="Original Spices"
            style={{ height: 110, width: "auto" }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.9rem" }}
          >
            <div style={{ display: "flex", gap: "0.4rem" }}>
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#E8A020",
                    display: "inline-block",
                  }}
                  animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: "'Playfair Display',serif",
                fontStyle: "italic",
                color: "rgba(44,24,16,0.4)",
                fontSize: "0.85rem",
                letterSpacing: "0.04em",
              }}
            >
              Bringing spices to your door...
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
