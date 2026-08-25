'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import './Navbar.css'; // We'll isolate component CSS

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <Link href="/" className="logo">
        <span className="logo-title">SNRS & Associates</span>
        <span className="logo-subtitle">Chartered Accountants</span>
      </Link>
      <nav>
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About Us</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/team">Our Team</Link></li>
          <li><Link href="/knowledge">Knowledge</Link></li>
          <li><Link href="/links">Useful Links</Link></li>
          <li><Link href="/career">Career</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
          <li><Link href="/login" className="login-btn">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
}