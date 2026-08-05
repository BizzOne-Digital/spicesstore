import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="Original Spices" style={{ height: 76, width: "auto" }} />
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/shop" className="nav-link nav-cta">Order Now</Link>
        </div>

        <button className="nav-hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          {open
            ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          }
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu open"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            {[["Home","/"],["Shop","/shop"],["About","/about"],["Contact","/contact"]].map(([l,h])=>(
              <Link key={l} to={h} className="nav-link" onClick={() => setOpen(false)}>{l}</Link>
            ))}
            <Link to="/shop" className="nav-link nav-cta" style={{ textAlign:"center" }} onClick={() => setOpen(false)}>Order Now</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
