import './globals.css';
export const metadata = { title: 'Naser Stock Management', description: 'Free stock management software for Naser - products, stock in/out, suppliers, sales and reports' };

function Footer() {
  return (
    <footer className="yf-footer">
      <style>{`
        .yf-footer{background:#323232;color:#d9d9d9;padding:60px 8vw 24px}
        .yf-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px;max-width:1200px;margin:0 auto}
        .yf-brand{font-size:36px;font-weight:800;color:#ff4c24;margin:0 0 18px}
        .yf-footer p{line-height:1.7;margin:0 0 10px}
        .yf-footer h3{color:#fff;font-size:20px;letter-spacing:1px;margin:6px 0 20px}
        .yf-links{list-style:none;padding:0;margin:0;display:grid;gap:12px}
        .yf-footer a{color:#d9d9d9;text-decoration:none}
        .yf-footer a:hover{color:#ff4c24}
        .yf-social{display:flex;gap:14px;margin-top:24px}
        .yf-social a{width:40px;height:40px;border:1px solid #d9d9d9;border-radius:50%;display:grid;place-items:center;font-weight:700}
        .yf-bottom{max-width:1200px;margin:44px auto 0;padding-top:22px;border-top:1px solid #555;text-align:center}
        @media(max-width:760px){.yf-grid{grid-template-columns:1fr}}
      `}</style>
      <div className="yf-grid">
        <div>
          <p className="yf-brand">Naser Stock.</p>
          <p>Free stock management software for products, stock in/out, suppliers, sales and reports.</p>
          <div className="yf-social">
            <a href="https://www.facebook.com/ab.naser.50032" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://github.com/abunaser81" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
            <a href="https://wa.me/8801832617081" target="_blank" rel="noreferrer" aria-label="WhatsApp">W</a>
          </div>
        </div>
        <div>
          <h3>COMPANY</h3>
          <ul className="yf-links">
            <li><a href="/">Home</a></li>
            <li><a href="/admin">Admin</a></li>
            <li><a href="https://ab-naser.vercel.app" target="_blank" rel="noreferrer">Developer Portfolio</a></li>
          </ul>
        </div>
        <div>
          <h3>GET IN TOUCH</h3>
          <p><a href="tel:+8801832617081">01832-617081</a></p>
          <p><a href="mailto:abunaser50032@gmail.com">abunaser50032@gmail.com</a></p>
          <p>Chattogram, Bangladesh</p>
          <p>Abu Bin Naser, B.Sc in CSE, PCIU</p>
        </div>
      </div>
      <div className="yf-bottom">Copyright 2026 © Naser Stock Management. All Rights Reserved.</div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}<Footer /></body></html>);
}
