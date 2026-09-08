import './Team.css';

export default function Team() {
  const partners = [
  {
    role: "SENIOR PARTNER",
    name: "CA Shailendra Nath",
    qualifications: "B.Sc (Hons), LLM , FCA, DISA",
    description: (
      <>
        In practice for 29 years, he leads the firm's most complex assurance and advisory mandates. His post-qualification credentials include the DISA, a Diploma in International Trade Laws & WTO, and ICAI certificate courses in <strong>Concurrent Audit of Banks</strong> and in <strong>Forensic Accounting & Fraud Detection</strong>. He is empanelled as a Peer Reviewer with the Peer Review Board of ICAI.
      </>
    ),
    footer: "29 years in practice • Assurance & Forensic Audit"
  },

  {
    role: "PARTNER",
    name: "CA Ritu Raj",
    qualifications: "M.Com, FCA",
    description: "A Fellow Member of the Institute of Chartered Accountants of India with fifteen years in practice, he works across the firm's audit, assurance and taxation engagements, bringing a steady, detail-first approach to every assignment.",
    footer: "15 years in practice • Audit & Taxation"
  },

  {
    role: "PARTNER",
    name: "CA Yogendra Kumar",
    qualifications: "M.Com, FCA, ACWA",
    description: (
      <>
        Dually qualified as a Fellow Chartered Accountant and an Associate Member of the Institute of Cost & Works Accountants of India, with fourteen years in practice. Certified by the ICAI in <strong>Concurrent Audit of Banks</strong>, he brings a costing and systems perspective to the firm's audit and advisory work.
      </>
    ),
    footer: "14 years in practice • Audit & Cost Accounting"
  },

  {
    role: "PARTNER",
    name: "CA Gulbahar Ahmad",
    qualifications: "B.Com, LLB, FCA, DISA",
    description: (
      <>
        A commerce and law graduate in practice for thirteen years, holding one of the widest certification sets at the firm — ICAI certificate courses in <strong>GST</strong>, <strong>Indian Accounting Standards (Ind AS)</strong>, <strong>Concurrent Audit of Banks</strong>, <strong>Forensic Accounting & Fraud Detection</strong>, <strong>Real Estate</strong> and <strong>New Age Auditors</strong>. He is empanelled as a Peer Reviewer with the Peer Review Board of ICAI.
      </>
    ),
    footer: "13 years in practice • GST & Ind AS"
  },

  {
    role: "PARTNER",
    name: "CA Pradip Kumar",
    qualifications: "B.Com, ACA",
    description: "An Associate Member of the Institute of Chartered Accountants of India with fourteen years in practice, he anchors execution across the firm's audit and compliance engagements, working closely with client teams on the ground.",
    footer: "14 years in practice • Audit & Compliance"
  }
];

  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="banner-bg team-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Our Team</h1>
      </div>

      <section className="team-section">
        <div className="team-header">
            <h2>The Partners</h2>
            <p>Engagements at the firm are led directly by its partners — senior Chartered Accountants in practice since 1999.</p>
        </div>
        
        <div className="team-grid">
          {partners.map((partner, index) => (
            <div className="partner-card" key={index}>
              <div className="partner-content">
                <span className="partner-role">{partner.role}</span>
                <h3 className="partner-name">{partner.name}</h3>
                <span className="partner-quals">{partner.qualifications}</span>
                <p className="partner-desc">{partner.description}</p>
              </div>
              <div className="partner-footer">
                {partner.footer}
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section className="stats-section">
        <div className="section-subtitle">Beyond the Partners</div>
        <h2>Supported by a full-time team</h2>
        <p>The partners are supported by a 23-member team across the firm's offices in New Delhi, Greater Noida and Dhanbad.</p>
        
        <div className="stats-grid">
          {[
            { num: '3', label: 'Qualified CA Assistants' },
            { num: '12', label: 'Audit Assistants' },
            { num: '4', label: 'Article Clerks' },
            { num: '4', label: 'Administrative Staff' }
          ].map((stat, i) => (
            <div className="stat-item" key={i}>
              <div className="stat-number">{stat.num}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}