'use client';

import './Knowledge.css';

interface KnowledgeItem {
  title: string;
  description: string;
  features: string[];
  link: string; // Added a link property for external routing
}

export default function Knowledge() {
  const knowledgeItems: KnowledgeItem[] = [
    {
      title: "PDF Splitter",
      description: "Split your PDF by page range, fixed intervals, file size, or extract individual pages.",
      features: [
        "4 split modes available",
        "Extract individual pages",
        "Download options available",
        "Handles large files easily"
      ],
      link: "https://www.ilovepdf.com/split_pdf" // Free external tool
    },
    {
      title: "ITR-U: Updated Return",
      description: "File corrections to your income tax return under Section 139(8A). Know the deadlines and additional tax rates before March 31, 2026.",
      features: [
        "March 31, 2026 deadline alert",
        "AY 2022-23 to AY 2025-26 coverage",
        "Before vs After deadline rates",
        "Eligibility & restrictions"
      ],
      link: "https://eportal.incometax.gov.in/" // Official IT portal
    },
    {
      title: "Compliance Calendar",
      description: "Stay on top of your compliance deadlines with our monthly calendar view of all statutory due dates.",
      features: [
        "Monthly compliance overview",
        "Income Tax, GST, Companies Act",
        "Color-coded by Act type",
        "Navigate current & next month"
      ],
      link: "https://cleartax.in/s/compliance-calendar" // Useful free calendar
    }
  ];

  return (
    <div className="knowledge-page">
      {/* Hero Banner */}
      <div className="page-banner">
        <div className="banner-bg knowledge-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Knowledge Center</h1>
      </div>

      <section className="knowledge-section">
        <div className="knowledge-header">
            <h2>Tools & Resources</h2>
            <div className="header-underline"></div>
            <p>Tools and resources from our experts to help you make informed financial decisions.</p>
        </div>
        
        <div className="knowledge-grid">
          {knowledgeItems.map((item, index) => (
            <div className="knowledge-card" key={index}>
              <div className="card-top">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              
              <ul className="feature-list">
                {item.features.map((feature, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="check-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="card-action">
                {/* Changed from a Button that opens a modal to an Anchor tag that links externally */}
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="view-details-btn"
                  style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none' }}
                >
                  Access Tool
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}