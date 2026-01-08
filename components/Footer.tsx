import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';
import { SECTION_IDS } from '../constants';

export const Footer: React.FC = () => {
    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <footer className="bg-black border-t border-gray-900 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Logo className="h-10 w-auto mb-6" />
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Orx is a premium digital marketing agency dedicated to scaling modern businesses through data-driven strategies and world-class design.
            </p>
            <div className="flex space-x-4">
                <a href="https://www.instagram.com/orx.digitals/" className="text-gray-400 hover:text-orx-blue1 transition-colors"><Instagram size={20}/></a>
                <a href="https://www.linkedin.com/in/orx-digitals-1750853a4" className="text-gray-400 hover:text-orx-blue1 transition-colors"><Linkedin size={20}/></a>
                <a href="#" className="text-gray-400 hover:text-orx-blue1 transition-colors"><Twitter size={20}/></a>
                <a href="#" className="text-gray-400 hover:text-orx-blue1 transition-colors"><Facebook size={20}/></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="/" className="hover:text-orx-blue2 transition-colors">Home</Link></li>
                <li><Link to="/why-us" className="hover:text-orx-blue2 transition-colors">About Us</Link></li>
                <li><Link to="/services" className="hover:text-orx-blue2 transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-orx-blue2 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="/service/social" className="hover:text-orx-blue2 transition-colors">Social Media Marketing</Link></li>
                <li><Link to="/service/performance" className="hover:text-orx-blue2 transition-colors">PPC & Advertising</Link></li>
                <li><Link to="/service/pr" className="hover:text-orx-blue2 transition-colors">Influencer & PR Marketing</Link></li>
                <li><Link to="/service/content" className="hover:text-orx-blue2 transition-colors">SEO & Content</Link></li>
                <li><Link to="/service/strategy" className="hover:text-orx-blue2 transition-colors">Brand Strategy</Link></li>
                <li><Link to="/service/ads" className="hover:text-orx-blue2 transition-colors">Digital & Offline Advertising</Link></li>
                <li><Link to="/service/production" className="hover:text-orx-blue2 transition-colors">Photography & Video</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Orx Digital Marketing. All rights reserved.</p>
            <p className="text-gray-700 text-xs mt-2 md:mt-0">Designed for Growth.</p>
        </div>
      </div>
    </footer>
  );
};