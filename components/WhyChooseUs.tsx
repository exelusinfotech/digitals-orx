import React from 'react';
import { Lightbulb, BarChart2, Layers, Quote } from 'lucide-react';
import { SECTION_IDS } from '../constants';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id={SECTION_IDS.WHY_US} className="bg-black relative overflow-hidden">
      
      {/* SECTION 1: Who We Are */}
      <div className="py-24 container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
                <span className="text-orx-blue1 font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                    Who <span className="text-orx-blue2">We Are</span>
                </h2>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <p>
                        We are a full-service <strong className="text-white">Marketing & Advertising Agency</strong> built to help brands grow with clarity, creativity, and confidence. In an ever-evolving digital and media landscape, we exist to bridge the gap between businesses and their audiences through strategic marketing, impactful advertising, and compelling visual storytelling.
                    </p>
                    <p>
                        Our company was founded with a simple belief: <br/>
                        <span className="text-orx-blue3 italic">Marketing should not just look good — it should deliver real, measurable results.</span>
                    </p>
                    <p>
                        We work with startups, growing businesses, and established brands, helping them build strong market presence, generate leads, increase visibility, and create long-term brand value.
                    </p>
                </div>
            </div>
            
            <div className="bg-gray-900/30 p-8 rounded-3xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6">Our Mission & Vision</h3>
                <div className="space-y-8">
                    <div>
                        <h4 className="text-orx-blue4 font-semibold mb-2 uppercase text-sm tracking-wide">Mission</h4>
                        <p className="text-gray-400">To empower businesses with smart marketing strategies, powerful advertising, and compelling visual content that drives measurable growth and long-term brand success.</p>
                    </div>
                    <div>
                        <h4 className="text-orx-blue4 font-semibold mb-2 uppercase text-sm tracking-wide">Vision</h4>
                        <p className="text-gray-400">To become a trusted marketing partner for brands across industries by consistently delivering creativity, strategy, and performance at the highest standards.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* SECTION 2: Philosophy */}
      <div className="py-20 bg-gray-950 border-y border-gray-900">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-white">Our Philosophy</h3>
                <p className="text-gray-500 mt-4">We believe successful marketing is built on three pillars.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-orx-blue1 transition-colors group">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-orx-blue1 transition-colors">
                        <Layers className="text-white" size={24} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Strategy Before Execution</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">Every campaign begins with deep research. We study your brand, audience, and market trends before creating a strategy that aligns with your goals.</p>
                </div>

                <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-orx-blue1 transition-colors group">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-orx-blue1 transition-colors">
                        <Lightbulb className="text-white" size={24} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Creativity With Purpose</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">Creativity is powerful only when it serves a purpose. Our ideas communicate clearly, engage emotionally, and convert effectively.</p>
                </div>

                <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-orx-blue1 transition-colors group">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-orx-blue1 transition-colors">
                        <BarChart2 className="text-white" size={24} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Data-Driven Decisions</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">We continuously analyze performance and optimize campaigns based on real data — ensuring consistent improvement and maximum ROI.</p>
                </div>
            </div>
        </div>
      </div>

      {/* SECTION 3: Founder's Message */}
      <div className="py-24 container mx-auto px-6">
        <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-10 md:p-16 rounded-3xl overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
                <Quote size={200} className="text-orx-blue1" />
            </div>
            
            <div className="relative z-10 max-w-4xl">
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                    <span className="w-12 h-1 bg-orx-blue1 rounded-full"></span>
                    Founder’s Message
                </h3>
                
                <div className="space-y-6 text-gray-400 leading-relaxed text-lg font-light">
                    <p>
                        "This company was founded with a clear and uncompromising vision — to build a marketing and advertising agency that delivers substance, strategy, and sustainable growth, not just surface-level visibility."
                    </p>
                    <p>
                        In an era where marketing is often reduced to trends and tactics, I believe true marketing begins with understanding human behavior, brand purpose, and long-term business objectives. It is not about being everywhere; it is about being relevant, consistent, and impactful.
                    </p>
                    <p>
                        This agency was created to bring clarity, discipline, and excellence into every aspect of brand communication. We approach every brand as a long-term partner. Strategy is at the core of everything we do, supported by thoughtful creativity and informed by data.
                    </p>
                    <p>
                        Visual storytelling plays a defining role in modern marketing. Recognizing this early, we invested in strong in-house capabilities for professional photography, videography, and creative production. This allows us to maintain complete control over quality.
                    </p>
                    <p className="font-medium text-white pt-4">
                        Thank you for placing your trust in us. We look forward to building brands that are not only seen, but remembered, respected, and chosen.
                    </p>
                </div>

                <div className="mt-10 pt-10 border-t border-gray-800">
                    <p className="text-white font-bold text-xl">The Founder</p>
                    <p className="text-orx-blue2 text-sm">Orx Digital Marketing</p>
                </div>
            </div>
        </div>
      </div>

    </section>
  );
};