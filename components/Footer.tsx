import './Footer.css'; 

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-col">
          <h3>S N R S & Associates</h3>
          <h4>Chartered Accountants</h4>
          <ul>
            <p>Established in 1999, S N R S & Associates has built a strong legacy of professional excellence, integrity and trust. With extensive experience across audit, taxation, advisory, due diligence, assurance and financial services, we are committed to delivering independent, quality-driven and timely solutions with the highest standards of professional care and client satisfaction.</p>
          </ul>
        </div>
        <div className="footer-col">
          <h4>🏛️ Head Office</h4>
          <p>📍413, Pratap Bhawan, 5, Bahadur Shah Zafar Marg,<br />New Delhi – 110002</p>
          <br />
          <p>Tel: +91-11-23730444, +91-11-23730888<br />Fax: +91-11-23731888<br />Mobile: +91 98101 36442 / +91 99530 58730</p>
          <br />
        </div>
        <div className="footer-col">
          <h4>🏢 Branch Offices</h4>
          <p>📍C-004, Mitra SAS Ltd, Pocket P-7, Greater Noida,<br />Uttar Pradesh – 201301<br />Mobile: +91 75032 01337</p>
          <br /><br />
          <p>📍Rasulbag, Post Bhaga, Thana Jharia,<br />Dhanbad – 828301<br />Mobile: +91 85859 94403</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 S N R S & Associates, Chartered Accountants. All rights reserved.</div>
        <div>New Delhi • Greater Noida • Dhanbad</div>
      </div>
    </footer>
  );
}