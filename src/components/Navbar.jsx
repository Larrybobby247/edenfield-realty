import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faPhone } from '@fortawesome/free-solid-svg-icons';
import { EDENFIELDS_REALTY_DATA } from '../data/data';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Listings', href: '#listings' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
    }`}>
      <div className="section-padding max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-primary font-bold text-lg font-display">{EDENFIELDS_REALTY_DATA.logo}</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-display font-bold text-xl leading-tight">Edenfields</h1>
            <p className="text-accent text-xs tracking-wider">REALTY LTD</p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-white/90 hover:text-accent text-sm font-medium transition-colors duration-200">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href={`tel:${EDENFIELDS_REALTY_DATA.contact.phone}`} className="hidden md:flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-lg font-semibold text-sm hover:bg-accent-light transition-colors">
            <FontAwesomeIcon icon={faPhone} className="text-xs" />
            Call Us
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white text-2xl p-2" aria-label="Toggle menu">
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
          </button>
        </div>
      </div>

      <div className={`lg:hidden absolute top-full left-0 w-full bg-primary/98 backdrop-blur-md transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="section-padding py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-white/90 hover:text-accent text-base font-medium py-2 border-b border-white/10 transition-colors">
              {link.name}
            </a>
          ))}
          <a href={`tel:${EDENFIELDS_REALTY_DATA.contact.phone}`} className="flex items-center justify-center gap-2 bg-accent text-primary px-4 py-3 rounded-lg font-semibold mt-2">
            <FontAwesomeIcon icon={faPhone} />
            {EDENFIELDS_REALTY_DATA.contact.phone}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;