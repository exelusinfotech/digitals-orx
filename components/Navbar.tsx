import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';
import { COLORS } from '../constants';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Why Us', path: '/why-us' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/90 backdrop-blur-md py-4"
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="cursor-pointer">
          <Logo className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-white hover:text-orx-blue4 transition-colors font-medium text-sm tracking-wide"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/booking"
            className="bg-orx-blue1 hover:bg-orx-blue2 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-orx-blue1/30"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-800 p-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-white text-left text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/booking"
            className="bg-orx-blue1 text-white px-6 py-3 rounded-full font-semibold text-center w-full"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Consultation
          </Link>
        </div>
      )}
    </nav>
  );
};