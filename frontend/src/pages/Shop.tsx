import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { api, readCachedProducts, categories, Product } from "../lib/api";
import SpiceCard, { SpiceCardSkeleton } from "../components/SpiceCard";
import OrderForm from "../components/OrderForm";
import FadeIn from "../components/FadeIn";

export default function Shop() {
  const [params] = useSearchParams();
  const pre = params.get("order") || undefined;
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [spices, setSpices] = useState<Product[]>(readCachedProducts);

  useEffect(() => {
    api.getProductsCached().then(setSpices).catch(() => {});
  }, []);

  const filtered = spices.filter(s=>{
    const mc = cat==="All"||s.category===cat;
    const mq = s.name.toLowerCase().includes(q.toLowerCase())||s.hindiName.toLowerCase().includes(q.toLowerCase());
    return mc&&mq;
  });

  const preselected = pre ? spices.find(s=>s.slug===pre)?._id : undefined;

  return (
    <div className="container" style={{paddingTop:"3.5rem",paddingBottom:"4rem"}}>
      <FadeIn style={{marginBottom:"2.5rem"}}>
        <span className="sec-label">All Products</span>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"2.5rem",color:"#2C1810",margin:"0.4rem 0 0.3rem"}}>Our Spice Collection</h1>
        <p style={{color:"rgba(44,24,16,0.5)",fontSize:"0.9rem"}}>Authentic Indian spices — pure, fresh, and ready to ship.</p>
      </FadeIn>

      <div className="shop-layout">
        <div>
          <div className="filter-bar">
            <input className="search-input" type="text" placeholder="Search spices..." value={q} onChange={e=>setQ(e.target.value)}/>
            {categories.map(c=>(
              <button key={c} className={`filter-btn${cat===c?" active":""}`} onClick={()=>setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="cards-grid" style={{marginTop:0}}>
            {!spices.length&&Array.from({length:6},(_,i)=><SpiceCardSkeleton key={i}/>)}
            <AnimatePresence mode="popLayout">
              {filtered.map(s=>(
                <motion.div
                  key={s._id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <SpiceCard spice={s}/>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {spices.length>0&&!filtered.length&&<p style={{textAlign:"center",padding:"4rem",color:"rgba(44,24,16,0.35)",fontFamily:"'Playfair Display',serif",fontSize:"1.2rem"}}>No spices found.</p>}
        </div>
        <div>
          <div style={{position:"sticky",top:"104px"}}>
            <OrderForm key={preselected||"none"} preselectedId={preselected} spices={spices}/>
            <div className="sidebar-note">Orders over <strong>$100</strong> get <strong>15% off</strong> automatically applied.</div>
            <div className="sidebar-phone">
              <p>Prefer to order by phone?</p>
              <a href="tel:+14372437862">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.0 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                +1 437 243 7862
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
