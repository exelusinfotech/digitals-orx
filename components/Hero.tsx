import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black"
    >
      <style>
        {`
          @keyframes slight-move {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(10px); }
          }
          .slight-move {
            animation: slight-move 2s ease-in-out infinite;
          }
        `}
      </style>
      {/* Abstract Background Shapes */}
      <div className="absolute top-20 right-[-10%] w-[600px] h-[600px] bg-orx-blue1 rounded-full opacity-20 blur-[100px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-orx-blue3 rounded-full opacity-10 blur-[80px]" />
      
      {/* Decorative SVG Circles/Rings */}
      <svg className="absolute top-1/4 right-10 w-64 h-64 opacity-20 animate-float" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="url(#blueGrad)" strokeWidth="2" fill="none" />
        <defs>
          <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0072E5" />
            <stop offset="100%" stopColor="#70D3FC" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-gray-900/50 border border-gray-800 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-orx-blue2 animate-pulse"></span>
            <span className="text-gray-300 text-xs font-semibold tracking-wider uppercase">Orx Digital Agency</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
            Digital Marketing <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orx-blue4 to-orx-blue1">
              Agency
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-2 font-light">
            Grow Your Business With Us
          </p>

          <div className="flex items-center space-x-4 text-orx-blue3 text-sm font-semibold mb-10 tracking-wide uppercase">
            <span>Social Media</span>
            <span className="w-1.5 h-1.5 bg-gray-600 rounded-full" />
            <span>Ads</span>
            <span className="w-1.5 h-1.5 bg-gray-600 rounded-full" />
            <span>Branding</span>
            <span className="w-1.5 h-1.5 bg-gray-600 rounded-full" />
            <span>SEO</span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/booking"
              className="bg-orx-blue1 hover:bg-orx-blue2 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center transition-all shadow-lg hover:shadow-orx-blue1/50"
            >
              Book a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-gray-700 hover:border-orx-white text-white px-8 py-4 rounded-full font-bold flex items-center justify-center transition-all"
            >
              Contact Us
              <MessageCircle className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="animate-fade-in-up">
          <img
            src="/11 rob.png"
            alt="11 Rob"
            className="w-full max-w-md mx-auto slight-move"
          />
        </div>
      </div>
    </section>
  );
};