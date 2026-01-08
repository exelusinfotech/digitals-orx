import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SECTION_IDS } from '../constants';

interface ServiceDetailData {
  title: string;
  subtitle: string;
  description: string;
  includes: string[];
  benefits?: string[];
  process?: string[];
}

const serviceDetails: Record<string, ServiceDetailData> = {
  strategy: {
    title: 'Strategic Brand Building',
    subtitle: 'We build powerful brands that connect, communicate, and convert.',
    description: 'Our brand strategy and management services focus on creating cohesive, impactful brand identities that resonate with your target audience and drive business growth.',
    includes: [
      'Brand positioning & messaging',
      'Brand voice & communication strategy',
      'Brand identity direction',
      'Rebranding & brand refresh strategy',
      'Brand consistency & market presence management'
    ],
    benefits: [
      'Clear brand positioning in the market',
      'Consistent messaging across all touchpoints',
      'Stronger customer loyalty and recognition',
      'Competitive advantage through unique positioning',
      'Scalable brand foundation for growth'
    ]
  },
  ads: {
    title: 'Digital & Offline Advertising',
    subtitle: 'Impactful advertising campaigns designed to communicate clearly and engage emotionally.',
    description: 'We create compelling advertising campaigns that cut through the noise and deliver measurable results across digital and traditional media channels.',
    includes: [
      'Advertising creative concepts',
      'Social media creatives',
      'Digital & print ads',
      'Motion graphic concepts',
      'Campaign visual direction',
      'Press release strategy & distribution',
      'Online PR & media outreach',
      'Media planning & buying',
      'Offline advertising (print, radio, outdoor)'
    ],
    benefits: [
      'Increased brand awareness and visibility',
      'Higher engagement rates across platforms',
      'Measurable ROI from advertising spend',
      'Consistent brand messaging',
      'Multi-channel campaign coordination'
    ]
  },
  performance: {
    title: 'Performance Marketing',
    subtitle: 'Data-driven campaigns focused on generating leads, increasing visibility, and maximizing ROI.',
    description: 'Our performance marketing services deliver measurable results through targeted campaigns that drive conversions and maximize your marketing budget.',
    includes: [
      'Meta (Facebook & Instagram) Ads',
      'Google Ads & YouTube Ads',
      'LinkedIn Ads',
      'Remarketing & retargeting',
      'A/B testing & campaign scaling',
      'Lead funnel strategy',
      'Paid lead campaigns',
      'Retargeting strategies',
      'Lead quality optimization',
      'Conversion analysis'
    ],
    benefits: [
      'Measurable ROI on marketing spend',
      'Qualified leads for your sales team',
      'Optimized campaign performance',
      'Data-driven decision making',
      'Scalable growth strategies'
    ]
  },
  social: {
    title: 'Social Media Growth',
    subtitle: 'Building strong market presence through consistent engagement and community management.',
    description: 'We help brands establish authentic connections with their audience through strategic social media management and community building.',
    includes: [
      'Social media strategy & planning',
      'Content calendars',
      'Post captions & hashtag strategy',
      'Reels & short-form video planning',
      'Community management',
      'Influencer coordination',
      'Platforms: Instagram, Facebook, LinkedIn, X, TikTok, YouTube'
    ],
    benefits: [
      'Increased social media engagement',
      'Growing and engaged follower base',
      'Stronger brand community',
      'Higher visibility and reach',
      'Authentic brand storytelling'
    ]
  },
  content: {
    title: 'Content Strategy',
    subtitle: 'Compelling storytelling that bridges the gap between businesses and their audiences.',
    description: 'We create content that educates, entertains, and converts your audience into loyal customers through strategic storytelling and messaging.',
    includes: [
      'Blog & article writing',
      'Website content strategy',
      'Ad copywriting',
      'Social media content',
      'Video scripts & storytelling',
      'Case studies & brand stories'
    ],
    benefits: [
      'Improved SEO rankings through quality content',
      'Stronger thought leadership position',
      'Better audience engagement and retention',
      'Consistent brand voice across all content',
      'Higher conversion rates from content'
    ]
  },
  pr: {
    title: 'Influencer & PR Marketing',
    subtitle: 'Connecting your brand with key voices to amplify your message and build authority.',
    description: 'We leverage influencer partnerships and strategic PR initiatives to build credibility, expand reach, and establish your brand as an industry authority.',
    includes: [
      'Influencer identification & onboarding',
      'Campaign planning & execution',
      'Creator coordination',
      'Performance tracking',
      'Long-term partnerships',
      'Press release strategy & distribution',
      'Online PR & media outreach',
      'Brand reputation management'
    ],
    benefits: [
      'Expanded reach through trusted voices',
      'Enhanced brand credibility and authority',
      'Authentic audience connections',
      'Amplified brand messaging',
      'Long-term partnership opportunities'
    ]
  },
  production: {
    title: 'Photography & Video',
    subtitle: 'In-house professional production ensuring every visual asset reflects the highest quality standards.',
    description: 'Our in-house production team handles everything from concept to final delivery, ensuring your visual content meets the highest professional standards.',
    includes: [
      'Product shoots',
      'Brand & commercial shoots',
      'Corporate shoots',
      'Lifestyle shoots',
      'Fashion shoots',
      'Food photography & videography',
      'Event coverage',
      'Ad films & promotional shoots',
      'Social media reels & short-form videos',
      'Video marketing strategy',
      'Video editing & motion graphics'
    ],
    benefits: [
      'Professional quality visual content',
      'Consistent brand aesthetic',
      'Cost-effective in-house production',
      'Fast turnaround times',
      'Complete creative control'
    ]
  }
};

export const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const service = id ? serviceDetails[id] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <p className="text-gray-400">The requested service could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orx-blue1/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 p-8">
        <div className="max-w-4xl mx-auto">
          <br/>
          <div className="mb-12">
            <span className="text-orx-blue1 font-bold tracking-widest uppercase text-sm">Service Detail</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
              {service.title}
            </h1>
            <p className="text-orx-blue3 text-xl font-semibold mb-4">
              {service.subtitle}
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-white mb-6">What's Included</h2>
              <ul className="space-y-3">
                {service.includes.map((item, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <span className="text-orx-blue1 mr-3 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.benefits && (
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-3xl">
                <h2 className="text-2xl font-bold text-white mb-6">Key Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                      <span className="text-green-400 mr-3 mt-1">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-orx-blue1/10 to-orx-blue3/10 border border-orx-blue1/20 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
              <p className="text-gray-400 mb-6">
                Let's discuss how we can help bring your vision to life with our expert {service.title.toLowerCase()} services.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 bg-orx-blue1 hover:bg-orx-blue3 text-white font-semibold rounded-full transition-colors duration-300"
              >
                Get In Touch
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
