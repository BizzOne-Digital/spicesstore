import { useEffect, useMemo, useState } from "react";
import { api, Product } from "../lib/api";

const emptyForm = {
  slug: "", name: "", hindiName: "", description: "", weight: "", price: 0,
  category: "Whole Spices", color: "#E8A020", bgColor: "#FFF8E8", featured: false,
  benefits: "", image: "", inStock: true, variants: "",
};

// "200g: 5, 400g: 8" <-> [{weight:"200g",price:5},{weight:"400g",price:8}]
const parseVariants = (text: string) => text.split(",").map(part => {
  const [weight, price] = part.split(":").map(x => x.trim());
  return { weight, price: Number(price) };
}).filter(v => v.weight && !isNaN(v.price));
const formatVariants = (p: Product) => (p.variants || []).map(v => `${v.weight}: ${v.price}`).join(", ");

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = () => {
    setLoading(true);
    api.getProducts().then(r => setProducts(r.products)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const stats = useMemo(() => ({
    total: products.length,
    featured: products.filter(p => p.featured).length,
    outOfStock: products.filter(p => p.inStock === false).length,
  }), [products]);

  const startCreate = () => { setEditingId(null); setForm(emptyForm); setShowForm(true); setError(""); };
  const startEdit = (p: Product) => {
    setEditingId(p._id);
    setForm({
      slug: p.slug, name: p.name, hindiName: p.hindiName, description: p.description,
      weight: p.weight, price: p.price, category: p.category, color: p.color,
      bgColor: p.bgColor, featured: !!p.featured, benefits: p.benefits.join(", "),
      image: p.image || "", inStock: p.inStock !== false, variants: formatVariants(p),
    });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const payload = {
      ...form,
      price: Number(form.price),
      variants: parseVariants(form.variants),
      benefits: form.benefits.split(",").map(b => b.trim()).filter(Boolean),
    };
    try {
      if (editingId) await api.updateProduct(editingId, payload);
      else await api.createProduct(payload);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await api.deleteProduct(id);
    load();
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const res = await api.uploadImage(file);
      setForm(p => ({ ...p, image: res.url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed");
    }
    setUploading(false);
    e.target.value = "";
  };

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Products</h1>
          <p className="admin-subtitle">Manage the spice catalog shown on the storefront.</p>
        </div>
        <button className="admin-btn-primary" onClick={startCreate}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Add Product
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-label">Total Products</div>
          <div className="admin-stat-value">{stats.total}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Featured</div>
          <div className="admin-stat-value accent">{stats.featured}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Out of Stock</div>
          <div className="admin-stat-value">{stats.outOfStock}</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2>All Products</h2>
        </div>

        {loading ? (
          <div className="admin-empty"><p>Loading products...</p></div>
        ) : !products.length ? (
          <div className="admin-empty">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#E8A020" strokeWidth="1.5"><path d="M20.59 13.41L13.42 20.58a2 2 0 01-2.83 0L2.58 12.57a2 2 0 010-2.83L9.75 2.58a2 2 0 012.83 0l7.99 7.99a2 2 0 010 2.83z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>
            <p>No products yet — add your first spice</p>
          </div>
        ) : (
          <div style={{overflowX: "auto"}}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Featured</th>
                  <th>Stock</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map(p=>(
                  <tr key={p._id}>
                    <td>
                      <div style={{display:"flex", alignItems:"center", gap:".8rem"}}>
                        {p.image ? (
                          <img src={p.image} alt={p.name} style={{width:44, height:44, borderRadius:8, objectFit:"cover", flexShrink:0, border:"1px solid rgba(232,160,32,.2)"}}/>
                        ) : (
                          <span style={{width:44, height:44, borderRadius:8, background:p.bgColor, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center"}}>
                            <span style={{width:10, height:10, borderRadius:"50%", background:p.color, display:"inline-block"}}/>
                          </span>
                        )}
                        <div>
                          <div className="admin-row-name">{p.name}</div>
                          <div className="admin-row-sub">{p.hindiName} · {p.variants?.length ? p.variants.map(v=>v.weight).join(" / ") : p.weight}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.category}</td>
                    <td style={{fontWeight:700, color:"#2C1810"}}>${p.price}</td>
                    <td>{p.featured ? <span className="admin-badge admin-badge-delivered">Featured</span> : "—"}</td>
                    <td>{p.inStock === false ? <span className="admin-badge admin-badge-cancelled">Out of stock</span> : <span className="admin-badge admin-badge-confirmed">In stock</span>}</td>
                    <td>
                      <div style={{display:"flex", gap:".5rem"}}>
                        <button onClick={()=>startEdit(p)} className="admin-icon-btn" title="Edit">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4z"/></svg>
                        </button>
                        <button onClick={()=>handleDelete(p._id)} className="admin-icon-btn danger" title="Delete">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="admin-modal-overlay" onClick={(e)=>{ if(e.target===e.currentTarget) setShowForm(false); }}>
          <div className="admin-modal">
            <div className="admin-modal-head">
              <h3>{editingId ? "Edit Product" : "New Product"}</h3>
              <button className="admin-modal-close" onClick={()=>setShowForm(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", gap:"1rem"}}>
              <div className="form-row-2">
                <div className="form-group"><label className="form-label">Name</label><input required className="form-input" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></div>
                <div className="form-group"><label className="form-label">Slug (unique id)</label><input required className="form-input" value={form.slug} onChange={e=>setForm(p=>({...p,slug:e.target.value}))}/></div>
              </div>
              <div className="form-row-2">
                <div className="form-group"><label className="form-label">Hindi Name</label><input className="form-input" value={form.hindiName} onChange={e=>setForm(p=>({...p,hindiName:e.target.value}))}/></div>
                <div className="form-group"><label className="form-label">Weight</label><input className="form-input" value={form.weight} onChange={e=>setForm(p=>({...p,weight:e.target.value}))}/></div>
              </div>
              <div className="form-group">
                <label className="form-label">Sizes &amp; Prices (optional — overrides Weight/Price)</label>
                <input className="form-input" placeholder="200g: 5, 400g: 8, 800g: 14" value={form.variants} onChange={e=>setForm(p=>({...p,variants:e.target.value}))}/>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={3} value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))}/></div>
              <div className="form-row-2">
                <div className="form-group"><label className="form-label">Price ($)</label><input required type="number" step="0.01" className="form-input" value={form.price} onChange={e=>setForm(p=>({...p,price:Number(e.target.value)}))}/></div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))}>
                    <option>Whole Spices</option><option>Ground Spices</option><option>Blends</option>
                  </select>
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group"><label className="form-label">Color (hex)</label><input className="form-input" value={form.color} onChange={e=>setForm(p=>({...p,color:e.target.value}))}/></div>
                <div className="form-group"><label className="form-label">Background Color (hex)</label><input className="form-input" value={form.bgColor} onChange={e=>setForm(p=>({...p,bgColor:e.target.value}))}/></div>
              </div>
              <div className="form-group">
                <label className="form-label">Product Image</label>
                <div style={{display:"flex", alignItems:"center", gap:"1rem"}}>
                  {form.image ? (
                    <img src={form.image} alt="Preview" style={{width:64, height:64, borderRadius:10, objectFit:"cover", border:"1px solid rgba(232,160,32,.25)"}}/>
                  ) : (
                    <div style={{width:64, height:64, borderRadius:10, background:"#F5EDE0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(44,24,16,.3)" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                    </div>
                  )}
                  <div style={{display:"flex", flexDirection:"column", gap:".4rem"}}>
                    <label className="btn-outline-dark" style={{padding:".5rem 1.1rem", fontSize:".8rem", cursor:"pointer", display:"inline-flex", width:"fit-content"}}>
                      {uploading ? "Uploading..." : form.image ? "Change Image" : "Upload Image"}
                      <input type="file" accept="image/*" onChange={handleImageSelect} disabled={uploading} style={{display:"none"}}/>
                    </label>
                    {form.image && (
                      <button type="button" onClick={()=>setForm(p=>({...p,image:""}))} style={{background:"none", border:"none", color:"#C4622D", fontSize:".78rem", cursor:"pointer", textAlign:"left", padding:0}}>Remove image</button>
                    )}
                  </div>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Benefits (comma separated)</label><input className="form-input" value={form.benefits} onChange={e=>setForm(p=>({...p,benefits:e.target.value}))}/></div>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
                  <input type="checkbox" checked={form.featured} onChange={e=>setForm(p=>({...p,featured:e.target.checked}))}/> Featured
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
                  <input type="checkbox" checked={form.inStock} onChange={e=>setForm(p=>({...p,inStock:e.target.checked}))}/> In Stock
                </label>
              </div>
              {error && <p className="error-msg">{error}</p>}
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn-submit" disabled={uploading} style={{width:"auto", padding:".7rem 1.6rem"}}>{editingId ? "Save Changes" : "Create Product"}</button>
                <button type="button" className="btn-outline-dark" onClick={()=>setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
