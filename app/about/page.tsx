'use client';

import './About.css';

export default function About() {
  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="banner-bg about-bg"></div>
        <div className="banner-overlay"></div>
        <h1>About Us</h1>
      </div>

      <section className="about-intro">
        <div className="intro-image-container">
            <img 
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80" 
              alt="About SNRS & Associates" 
              className="intro-image" 
            />
        </div>
        <div className="intro-content">
            <h2>S N R S & ASSOCIATES</h2>
            <p>
                S N R S & Associates, established in 1999, is a professionally managed Chartered Accountancy firm with over 27 years of experience in Audit, Assurance, Taxation and Financial Advisory Services.
            </p>
            <p>
                Based in New Delhi, the firm has built a strong reputation for delivering quality-driven, dependable and insightful professional services to a diverse clientele. Our core expertise includes Statutory Audit, Internal Audit, Stock Audit, Tax Audit, GST, TDS and Income Tax Compliance, supported by a dedicated team of experienced professionals and committed articled staff.
            </p>
            <p>
                With a strong emphasis on integrity, accuracy, confidentiality and professional excellence, we provide practical, timely and value-driven solutions tailored to the evolving needs of our clients.
            </p>
        </div>
      </section>

      <section className="info-grid-section">
        <div className="info-grid">
            <div className="grid-card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </div>
                <h3>Overview</h3>
                <p>Established in 1999, SNRS & Associates has over 27 years of experience conducting audits across multiple sectors. Apart from Audit, the Firm has gathered deep experience in Direct Tax, Indirect Tax, and business consultancy in the New Delhi region.</p>
            </div>
            
            <div className="grid-card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                </div>
                <h3>Mission</h3>
                <p>With "Precision in Practice, Excellence in Results" as the ultimate objective, the mission of SNRS & Associates is to nurture itself as a professional firm of repute that is competitive, dynamic, and focused on providing the best opportunity to progress for all associates and clients.</p>
            </div>

            <div className="grid-card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </div>
                <h3>Vision</h3>
                <p>Excellence, integrity, and independence represent the ultimate vision of SNRS & Associates in all its professional commitments. The firm works diligently to establish a strong presence across major states and rank among the top CA firms in the country.</p>
            </div>

            <div className="grid-card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
                </div>
                <h3>Track Record</h3>
                <p>The Firm has a proven track record over the decades of providing quality services, which has consistently resulted in clients achieving extraordinary financial performance and uncompromised compliance accuracy.</p>
            </div>
        </div>
      </section>
    </div>
  );
}