import { useEffect, useState } from "react";
import { api, Subscriber } from "../lib/api";

export default function AdminSubscribers() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSubscribers().then(r => setSubscribers(r.subscribers)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Discount Subscribers</h1>
          <p className="admin-subtitle">Leads collected from the 10% discount popup.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-label">Total Subscribers</div>
          <div className="admin-stat-value">{subscribers.length}</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head"><h2>All Subscribers</h2></div>

        {loading ? (
          <div className="admin-empty"><p>Loading subscribers...</p></div>
        ) : !subscribers.length ? (
          <div className="admin-empty">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#E8A020" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <p>No subscribers yet</p>
          </div>
        ) : (
          <div style={{overflowX: "auto"}}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Signed up</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map(s=>(
                  <tr key={s._id}>
                    <td className="admin-row-name">{s.name}</td>
                    <td>{s.email}</td>
                    <td style={{whiteSpace:"nowrap"}}>{new Date(s.createdAt).toLocaleString()}</td>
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
