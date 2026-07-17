import { useEffect, useMemo, useState } from "react";
import { api, Order } from "../lib/api";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.getOrders().then(r => setOrders(r.orders)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id: string, status: string) => {
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
    await api.updateOrderStatus(id, status);
  };

  const stats = useMemo(() => {
    const pending = orders.filter(o => o.status === "pending").length;
    const revenue = orders
      .filter(o => o.status !== "cancelled")
      .reduce((s, o) => s + o.total, 0);
    return { total: orders.length, pending, revenue };
  }, [orders]);

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Orders</h1>
          <p className="admin-subtitle">Every order placed from the storefront, newest first.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-label">Total Orders</div>
          <div className="admin-stat-value">{stats.total}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Pending</div>
          <div className="admin-stat-value accent">{stats.pending}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-label">Total Revenue</div>
          <div className="admin-stat-value">${stats.revenue.toFixed(2)}</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2>All Orders</h2>
        </div>

        {loading ? (
          <div className="admin-empty"><p>Loading orders...</p></div>
        ) : !orders.length ? (
          <div className="admin-empty">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#E8A020" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <p>No orders yet</p>
          </div>
        ) : (
          <div style={{overflowX: "auto"}}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Placed</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o=>(
                  <tr key={o._id}>
                    <td>
                      <div className="admin-row-name">{o.name}</div>
                      <div className="admin-row-sub">{o.email}{o.phone && ` · ${o.phone}`}</div>
                      <div className="admin-row-sub">{o.address}</div>
                    </td>
                    <td>
                      {o.items.map((it,i)=>(
                        <div key={i} style={{whiteSpace:"nowrap"}}>{it.name} × {it.quantity}</div>
                      ))}
                      {o.notes && <div className="admin-row-sub" style={{marginTop:".3rem"}}>Note: {o.notes}</div>}
                    </td>
                    <td style={{fontWeight:700, color:"#2C1810"}}>
                      ${o.total.toFixed(2)}
                      {o.discount > 0 && <div className="admin-row-sub">15% off applied</div>}
                    </td>
                    <td style={{whiteSpace:"nowrap"}}>{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div style={{display:"flex", flexDirection:"column", gap:".4rem", alignItems:"flex-start"}}>
                        <span className={`admin-badge admin-badge-${o.status}`}>{o.status}</span>
                        <select
                          className="admin-status-select"
                          value={o.status}
                          onChange={e=>handleStatusChange(o._id, e.target.value)}
                        >
                          {STATUSES.map(s=><option key={s} value={s}>{s[0].toUpperCase()+s.slice(1)}</option>)}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
