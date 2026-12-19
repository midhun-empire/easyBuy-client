import { Link } from "react-router-dom";


export default function Footer() {
     return <footer>
        <div className="footer-grid"><div><strong className="logo">EasyBuy</strong><p>The world's first multi-vendor hyperlocal price comparison and delivery platform.</p></div>{Object.entries({ Company: ['About Us', 'Careers', 'Press', 'Partners'], Support: ['Help Center', 'Delivery Areas', 'Track Order', 'Refund Policy'], Legal: ['Terms of Service', 'Privacy Policy', 'Cookie Settings', 'Anti-Fraud'], Download: ['Download iOS', 'Download Android', 'Price Match Guarantee'] }).map(([title, items]) => <div key={title}><b>{title}</b>{items.map(x => <p key={x}>{x}</p>)}</div>)}</div><div className="copyright">© 2026 EasyBuy Technologies. Hyperlocal. Hyper-fast.</div>
        
        </footer> }
