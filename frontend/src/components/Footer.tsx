import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
              <img src="/logo.png" alt="Original Spices" style={{ height: 84, width: "auto" }} />
            </div>
            <p className="footer-brand-desc">Authentic Indian spicess sourced directly from farms across India. Delivered to your door across Canada.</p>
            <div className="footer-contact-links">
              <a href="tel:+14372437862" className="footer-contact-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.0 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                +1 437 243 7862
              </a>
              <a href="mailto:akshayprashar6@gmail.com" className="footer-contact-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                akshayprashar6@gmail.com
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/shop" className="footer-link">Shop All Spices</Link>
            <Link to="/about" className="footer-link">Our Story</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
          </div>
          <div>
            <h4>How to Order</h4>
            {["Browse & select spices","Fill the order form","We confirm via email","Shipped to your door"].map((s,i)=>(
              <div key={i} className="footer-step"><span className="footer-step-n">{i+1}.</span><span>{s}</span></div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Original Spices. All rights reserved.</p>
          <p>Shipping across Canada</p>
        </div>
      </div>
    </footer>
  );
}
