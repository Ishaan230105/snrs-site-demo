'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll(); // Check on mount
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${scrolled ? 'scrolled' : ''}`}>
      <Link href="/" className="logo" onClick={closeMenu}>
        <span className="logo-title">S N R S & Associates</span>
        <span className="logo-subtitle">Chartered Accountants</span>
      </Link>
      
      <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={menuOpen ? 'active' : ''}>
        <ul>
          <li><Link href="/" onClick={closeMenu}>Home</Link></li>
          <li><Link href="/about" onClick={closeMenu}>About Us</Link></li>
          <li><Link href="/services" onClick={closeMenu}>Services</Link></li>
          <li><Link href="/team" onClick={closeMenu}>Our Team</Link></li>
          <li><Link href="/links" onClick={closeMenu}>Useful Links</Link></li>
          <li><Link href="/career" onClick={closeMenu}>Career</Link></li>
          <li><Link href="/contact" onClick={closeMenu}>Contact Us</Link></li>
          <li><Link href="/login" className="login-btn" onClick={closeMenu}>Login</Link></li>
        </ul>
      </nav>
    </header>
  );
}