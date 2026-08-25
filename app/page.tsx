'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import './Home.css'; // Add the .hero and .stats-section CSS here

const IMAGES = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop'
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="slideshow">
          {IMAGES.map((src, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
        <div className="overlay"></div>
        
        <div className="hero-content">
          <h1>Corporate Financial<br />Advisory Services</h1>
          <p>No matter how complex your business questions, we have the capabilities and experience to deliver precision and foresight.</p>
          <div className="hero-buttons">
            <Link href="/services" className="btn btn-primary">Our Services</Link>
            <Link href="/knowledge" className="btn btn-outline">SNRS Updates</Link>
          </div>
        </div>
      </section>
      <section className="about-intro">
        <div className="intro-image-container">
            <img 
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80" 
              alt="About SNRS & Associates" 
              className="intro-image" 
            />
        </div>
        <div className="intro-content">
            <h2>M/s SNRS & ASSOCIATES</h2>
            <p>
                M/s SNRS & Associates, established in 1999, has more than 27 years of experience in conducting prestigious audits and providing premier financial advisory services. Based in New Delhi near ITO Metro Station, the firm has vast experience in Company Audit, Tax Audit, and Societies Audit.
            </p>
            <p>
                Additionally, the firm possesses profound expertise in providing Taxation Services, including GST Returns, TDS Returns, and Income Tax Returns. Staffed by experienced Chartered Accountants, including Senior Partner CA Shailendra Nath, and a dedicated team of smart, intelligent article clerks, the firm provides precise financial solutions and guidance to clients.
            </p>
        </div>
      </section>
    </>
  );
}