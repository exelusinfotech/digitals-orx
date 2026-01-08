import React from 'react';
import {
  Share2,
  TrendingUp,
  Monitor,
  Search,
  Palette,
  Users
} from 'lucide-react';
import { SECTION_IDS } from '../constants';

const services = [
  {
    title: 'Social Media Marketing',
    description: 'Build brand presence and engage the right audience.',
    icon: Share2
  },
  {
    title: 'Google & Meta Advertising',
    description: 'Performance-driven ad campaigns focused on ROI.',
    icon: TrendingUp
  },
  {
    title: 'Website Design & Development',
    description: 'Modern, fast, conversion-optimized websites.',
    icon: Monitor
  },
  {
    title: 'Search Engine Optimization (SEO)',
    description: 'Improve visibility and drive high-intent organic traffic.',
    icon: Search
  },
  {
    title: 'Branding & Creative Strategy',
    description: 'Strong visuals and messaging that build trust and recall.',
    icon: Palette
  },
  {
    title: 'Lead Generation & Growth Strategy',
    description: 'Scalable systems for consistent lead flow.',
    icon: Users
  }
];

export const WhatWeDo: React.FC = () => {
  return (
    <section id={SECTION_IDS.WHAT_WE_DO} className="py-24 bg-gray-950 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-orx-blue1/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="text-orx-blue1 font-bold tracking-widest uppercase text-sm">Our Services</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
            What <span className="text-orx-blue3">We Do</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            We provide end-to-end digital solutions designed to drive traffic, engagement, and conversions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-3xl hover:border-orx-blue1/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-lg hover:shadow-orx-blue1/20"
            >
              <div className="w-14 h-14 bg-gray-950 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orx-blue1 transition-colors duration-300 shadow-lg border border-gray-800 group-hover:border-orx-blue1">
                <service.icon className="text-white w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orx-blue4 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
