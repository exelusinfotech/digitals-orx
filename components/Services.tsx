import React from 'react';
import { Link } from 'react-router-dom';
import {
  Megaphone,
  TrendingUp,
  Share2,
  PenTool,
  Users,
  Video,
  Target
} from 'lucide-react';
import { SECTION_IDS } from '../constants';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'strategy',
    title: 'Strategic Brand Building',
    description: 'We study your brand, audience, and competitors to create a strategy that aligns with long-term goals.',
    icon: Target
  },
  {
    id: 'ads',
    title: 'Digital & Offline Advertising',
    description: 'Impactful advertising campaigns designed to communicate clearly and engage emotionally across all mediums.',
    icon: Megaphone
  },
  {
    id: 'performance',
    title: 'Performance Marketing',
    description: 'Data-driven campaigns focused on generating leads, increasing visibility, and maximizing ROI.',
    icon: TrendingUp
  },
  {
    id: 'social',
    title: 'Social Media Growth',
    description: 'Building strong market presence through consistent engagement and community management.',
    icon: Share2
  },
  {
    id: 'content',
    title: 'Content Strategy',
    description: 'Compelling storytelling that bridges the gap between businesses and their audiences.',
    icon: PenTool
  },
  {
    id: 'pr',
    title: 'Influencer & PR Marketing',
    description: 'Connecting your brand with key voices to amplify your message and build authority.',
    icon: Users
  },
  {
    id: 'production',
    title: 'Photography & Video',
    description: 'In-house professional production ensuring every visual asset reflects the highest quality standards.',
    icon: Video
  }
];

export const Services: React.FC = () => {
  return (
    <section id={SECTION_IDS.SERVICES} className="py-24 bg-black relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orx-blue1/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="text-orx-blue1 font-bold tracking-widest uppercase text-sm">Core Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
            We Specialize In <span className="text-orx-blue3">Impact.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            We specialize exclusively in marketing, advertising, branding, and creative production. 
            By keeping our focus sharp, we ensure every campaign is thoughtful, effective, and aligned with business objectives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-3xl hover:border-orx-blue1/50 transition-all duration-300 group hover:-translate-y-2 ${index === services.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-14 h-14 bg-gray-950 rounded-2xl flex items-center justify-center group-hover:bg-orx-blue1 transition-colors duration-300 shadow-lg border border-gray-800 group-hover:border-orx-blue1">
                  <service.icon className="text-white w-7 h-7" />
                </div>
                <span className="text-gray-800 text-4xl font-bold opacity-20 group-hover:opacity-10 transition-opacity">
                  0{index + 1}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orx-blue4 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <Link
                to={`/service/${service.id}`}
                className="inline-flex items-center text-orx-blue1 hover:text-orx-blue3 transition-colors duration-300 font-semibold group-hover:translate-x-1 transform transition-transform"
              >
                Learn More
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-gray-500 text-sm">
                *Note: All technical development, websites, and IT services are handled by our trusted technology partner, allowing us to dedicate our full attention to marketing excellence.
            </p>
        </div>
      </div>
    </section>
  );
};