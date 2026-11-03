import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Product } from "../lib/api";

// Bump when product photos change so browsers drop old cached copies
const IMAGE_VERSION = 2;

export function SpiceCardSkeleton() {
  return (
    <div className="spice-card spice-card-skeleton" aria-hidden="true">
      <div className="spice-card-img skeleton-block"/>
      <div className="spice-card-body">
        <div className="skeleton-line" style={{width:"60%", height:18}}/>
        <div className="skeleton-line" style={{width:"40%"}}/>
        <div className="skeleton-line"/>
        <div className="skeleton-line" style={{width:"80%"}}/>
      </div>
    </div>
  );
}

export default function SpiceCard({ spice }: { spice: Product }) {
  return (
    <motion.div
      className="spice-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="spice-card-img" style={{ backgroundColor: spice.bgColor, position: "relative" }}>
        <img
          src={spice.image || `/spices/${spice.slug}.webp?v=${IMAGE_VERSION}`}
          alt={spice.name}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
          className="spice-img"
          loading="lazy"
          decoding="async"
          width={600}
          height={450}
          onError={e => { e.currentTarget.style.display = "none"; }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(44,24,16,0.35) 0%, transparent 55%)"
        }}/>
        <span className="spice-img-badge" style={{
          backgroundColor: "rgba(253,246,236,0.92)",
          color: spice.color,
          fontWeight: 700,
          position: "absolute", top: 12, left: 12, zIndex: 2
        }}>
          {spice.category}
        </span>
      </div>

      <div className="spice-card-body">
        <div className="spice-card-header">
          <h3 className="spice-name">{spice.name}</h3>
          <span className="spice-price">
            {spice.inStock === false ? "Coming soon" : `${spice.variants && spice.variants.length > 1 ? "from " : ""}$${spice.price}`}
          </span>
        </div>
        <p className="spice-hindi">
          {spice.hindiName}
          {spice.variants?.length
            ? " · " + spice.variants.map(v => `${v.weight} $${v.price}`).join(" · ")
            : spice.weight && ` · ${spice.weight}`}
        </p>
        <p className="spice-desc">{spice.description}</p>
        <div className="spice-tags">
          {spice.benefits.slice(0, 2).map(b => (
            <span key={b} className="spice-tag">{b}</span>
          ))}
        </div>
        {spice.inStock === false
          ? <span className="btn-order" style={{opacity:0.5, pointerEvents:"none"}}>Coming Soon</span>
          : <Link to={`/shop?order=${spice.slug}`} className="btn-order">Order This Spice</Link>}
      </div>
    </motion.div>
  );
}
