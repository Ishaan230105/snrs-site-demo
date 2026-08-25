import './Services.css';

export default function Services() {
  const servicesList = [
    {
      title: "Accounting",
      description: "The firm provides accounting and bookkeeping services, including financial statement preparation, financial budgeting, etc., to the clients."
    },
    {
      title: "Auditing",
      description: "As auditing is a core competency of the firm, all partners are engaged in conducting Statutory Audit, Tax Audit, Internal Audit, Company Audit, Concurrent Audit, Stock Audit, NGO and Trust Audit, FEMA Audit, etc."
    },
    {
      title: "Direct Taxes",
      description: "This service includes the preparation of income tax returns, representation before tax authorities, including filing appeals, tax planning, E-filing of income tax returns, computation of capital gains, assistance with faceless assessment and scrutiny, search, seizure, and survey procedures, preparation and E-filing of TDS returns, and assistance to clients in obtaining 12AA & 80G, FCRA Registration under the Income Tax Act."
    },
    {
      title: "Goods and Services Tax",
      description: "We provide legal opinions, consultancy, and compliance services for various indirect tax laws, such as GST, Central Excise, Entertainment Tax, etc. Our services encompass obtaining registration, amending registration certificates, filing returns, making tax payments, claiming credits, filing and obtaining refunds, responding to show cause notices, filing appeals, providing E-Way Bill assistance, and classifying HSN (Harmonized System of Nomenclature) and SAC (Service Accounting Codes) codes, among others."
    },
    {
      title: "Company Law Matters",
      description: "The key services provided in this segment include the incorporation of One Person Company, Private Limited Company, Public Limited Company, etc. Additionally, we offer LLP incorporation, Company Law compliance services, Search Report services, maintenance of Statutory Registers including minutes books, Registration of charge, and obtaining Director Identification Number (DIN). We also provide representation before the Registrar of Companies and NCLT (National Company Law Tribunal) for matters related to farmer producer organization, etc."
    },
    {
      title: "Corporate/Retail Finance",
      description: "We advise clients to understand the exact need of funds required for the business, prepare project reports, propose restructuring plans, prepare CMA (Credit Monitoring Arrangement) reports, etc."
    },
    {
      title: "Advisory Services for Setting up of Business",
      description: "The partners specialize in advising clients to understand upcoming/new business ideas. We also provide advice on government grants and subsidies available to business units, as well as the latest government schemes for promoting MSMEs, etc."
    },
    {
      title: "Other Services",
      description: "Other services include obtaining Permanent Account Number (PAN) / Tax Account Number (TAN), GST registration, registration of firms, Udyam Registration, drafting of partnership deeds, obtaining digital signatures, obtaining Import Export (IE) Code, providing certificates of financial position for visa purposes, startup registration, registration under labour laws, etc."
    },
    {
      title: "Startup Services",
      description: "We provide MVP development, startup funding and valuation, legal services, and advisory services about benefits available to startups from the central and state governments."
    }
  ];

  return (
    <div className="services-page">
      {/* Reusing the flawless banner structure */}
      <div className="page-banner">
        <div className="banner-bg services-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Our Services</h1>
      </div>

      <section className="services-section">
        <div className="section-header">
            <h2>Services being offered by our Firm</h2>
            <div className="header-underline"></div>
        </div>
        
        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="card-header">
                <h3>{service.title}</h3>
              </div>
              <div className="card-body">
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}