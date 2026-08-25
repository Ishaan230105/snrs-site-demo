import './Links.css';

export default function UsefulLinks() {
  const linkCategories = [
    {
      title: "Institutes",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path d="M12 14v7"></path></svg>,
      links: [
        { name: "Institute of Charted Accountant Of India", url: "https://www.icai.org/" },
        { name: "Institute of Company Secretaries of India", url: "https://www.icsi.edu/" },
        { name: "Institute of Cost and Work Accountants of India", url: "https://icmai.in/" },
        { name: "Institute of Chartered Financial Analysts of India", url: "https://www.icfaiuniversity.in/" },
        { name: "Institute of Internal Auditors", url: "https://iiaindia.co/" }
      ]
    },
    {
      title: "Regulators",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
      links: [
        { name: "Central Board Of Direct Taxes", url: "https://incometaxindia.gov.in/" },
        { name: "Department Of Company Affairs", url: "https://www.mca.gov.in/" },
        { name: "Central Board Of Excise & Customs", url: "https://www.cbic.gov.in/" },
        { name: "Reserve Bank Of India", url: "https://www.rbi.org.in/" },
        { name: "Securities Exchange Board Of India", url: "https://www.sebi.gov.in/" },
        { name: "Company Law Board", url: "https://nclt.gov.in/" }
      ]
    },
    {
      title: "Stock Exchanges in India",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>,
      links: [
        { name: "Bombay Stock Exchange", url: "https://www.bseindia.com/" },
        { name: "National Stock Exchange of India", url: "https://www.nseindia.com/" },
        { name: "Inter-connected Stock Exchange of India", url: "https://www.sebi.gov.in/" }
      ]
    },
    {
      title: "Ministries & Apex Offices",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>,
      links: [
        { name: "Ministry Of Finance", url: "https://finmin.nic.in/" },
        { name: "Ministry Of Commerce & Industry", url: "https://commerce.gov.in/" },
        { name: "Ministry Of Law & Justice", url: "https://lawmin.gov.in/" },
        { name: "Ministry Of Communication & Information Technology", url: "https://meity.gov.in/" },
        { name: "Department of Telecommunication", url: "https://dot.gov.in/" },
        { name: "Comptroller & Auditor General Of India", url: "https://cag.gov.in/" },
        { name: "Planning Commission", url: "https://niti.gov.in/" }
      ]
    },
    {
      title: "Income Tax & GST",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>,
      links: [
        { name: "Goods and Services Tax India (GST)", url: "https://www.gst.gov.in/" },
        { name: "Income Tax Dept, New Delhi", url: "https://incometaxindia.gov.in/" },
        { name: "Income Tax Dept, Mumbai", url: "https://incometaxindia.gov.in/" },
        { name: "Income Tax Dept, Bangalore", url: "https://incometaxindia.gov.in/" },
        { name: "Income Tax Dept, Pune", url: "https://incometaxindia.gov.in/" }
      ]
    }
  ];

  return (
    <div className="links-page">
      {/* Hero Banner */}
      <div className="page-banner">
        <div className="banner-bg links-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Useful Links</h1>
      </div>

      <section className="links-section">
        <div className="links-header">
            <h2>Reference Portal</h2>
            <div className="header-underline"></div>
            <p>Quick access to essential regulatory, financial, and institutional portals.</p>
        </div>
        
        <div className="links-grid">
          {linkCategories.map((category, index) => (
            <div className="category-card" key={index}>
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>
              <ul className="category-list">
                {category.links.map((link, i) => (
                  <li key={i}>
                    {/* target="_blank" opens the link in a new tab safely */}
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.name}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="external-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}