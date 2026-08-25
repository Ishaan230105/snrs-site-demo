import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <div className="page-banner">
        <div className="banner-bg contact-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Contact Us</h1>
      </div>

      <section className="contact-section">
        <div className="contact-header">
            <h2>Our Offices</h2>
            <p>We operate across two major locations to serve your audit, tax, and advisory needs.</p>
        </div>
        
        {/* Contact Cards Grid - Now 2 Columns */}
        <div className="contact-cards-container">
            
            {/* Head Office - New Delhi */}
            <div className="contact-card">
                <div className="card-icon-wrapper">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <h3>Head Office | New Delhi</h3>
                <p>413, Pratap Bhawan,<br/>5, Bahadur Shah Zafar Marg,<br/>New Delhi – 110002</p>
                <div className="contact-details">
                    <span className="contact-text">Ph: 011-23730444, 9810136442</span>
                    <span className="contact-text">shailnath@gmail.com</span>
                </div>
                <a 
                  href="https://maps.google.com/?q=413,+Pratap+Bhawan,+5,+Bahadur+Shah+Zafar+Marg,+New+Delhi" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="action-btn"
                >
                  View on Map
                </a>
            </div>

            {/* Branch Office - Greater Noida */}
            <div className="contact-card">
                <div className="card-icon-wrapper">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <h3>Branch | Greater Noida</h3>
                <p>C-004, Pocket P-7,<br/>Greater Noida,<br/>Uttar Pradesh – 201301</p>
                <div className="contact-details">
                    <span className="contact-text">Mob: +91 75032 01337, +91 70537 97129</span>
                    <span className="contact-text">ykrawat07@gmail.com</span>
                </div>
                <a 
                  href="https://maps.google.com/?q=C-004,+Pocket+P-7,+Greater+Noida,+Uttar+Pradesh" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="action-btn"
                >
                  View on Map
                </a>
            </div>

        </div>
      </section>
    </div>
  );
}