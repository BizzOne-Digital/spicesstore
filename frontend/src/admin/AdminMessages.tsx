import { useEffect, useState } from "react";
import { api, ContactMessage } from "../lib/api";

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMessages().then(r => setMessages(r.messages)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Contact Messages</h1>
          <p className="admin-subtitle">Messages submitted through the Contact Us form.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-label">Total Messages</div>
          <div className="admin-stat-value">{messages.length}</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head"><h2>All Messages</h2></div>

        {loading ? (
          <div className="admin-empty"><p>Loading messages...</p></div>
        ) : !messages.length ? (
          <div className="admin-empty">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#E8A020" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <p>No messages yet</p>
          </div>
        ) : (
          <div style={{overflowX: "auto"}}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Message</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {messages.map(m=>(
                  <tr key={m._id}>
                    <td>
                      <div className="admin-row-name">{m.name}</div>
                      <div className="admin-row-sub">{m.email}{m.phone && ` · ${m.phone}`}</div>
                    </td>
                    <td style={{maxWidth: "28rem"}}>{m.message}</td>
                    <td style={{whiteSpace:"nowrap"}}>{new Date(m.createdAt).toLocaleString()}</td>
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
