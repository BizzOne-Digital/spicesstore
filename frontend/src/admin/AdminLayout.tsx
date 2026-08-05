import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <svg width="32" height="32" viewBox="0 0 38 38" fill="none">
            <circle cx="19" cy="19" r="18" fill="#E8A020"/>
            <path d="M19 7C19 7 10 14 10 21C10 25.9 14.1 30 19 30C23.9 30 28 25.9 28 21C28 14 19 7 19 7Z" fill="#2C1810"/>
            <path d="M19 13C19 13 13 18 13 22C13 25 15.7 27.5 19 27.5C22.3 27.5 25 25 25 22C25 18 19 13 19 13Z" fill="#E8A020"/>
            <circle cx="19" cy="22" r="3.5" fill="#2C1810"/>
          </svg>
          <div>
            <span className="admin-brand-text-top">Original Spices</span>
            <span className="admin-brand-text-bot">Admin</span>
          </div>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin/orders" className={({isActive}) => `admin-nav-link${isActive ? " active" : ""}`}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Orders
          </NavLink>
          <NavLink to="/admin/products" className={({isActive}) => `admin-nav-link${isActive ? " active" : ""}`}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41L13.42 20.58a2 2 0 01-2.83 0L2.58 12.57a2 2 0 010-2.83L9.75 2.58a2 2 0 012.83 0l7.99 7.99a2 2 0 010 2.83z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>
            Products
          </NavLink>
          <NavLink to="/admin/messages" className={({isActive}) => `admin-nav-link${isActive ? " active" : ""}`}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Messages
          </NavLink>
          <NavLink to="/admin/subscribers" className={({isActive}) => `admin-nav-link${isActive ? " active" : ""}`}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Subscribers
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-row">
            <span className="admin-user-name">Signed in as <strong style={{color:"rgba(253,246,236,.85)"}}>{username}</strong></span>
          </div>
          <button onClick={handleLogout} className="admin-logout-btn" style={{marginTop: "0.75rem", width: "100%"}}>Logout</button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
