import React from 'react';
import { SECTION_IDS } from '../constants';

export const AboutUs: React.FC = () => {
  return (
    <section
      id={SECTION_IDS.ABOUTUS}
      className="py-24 bg-black relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orx-blue1/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orx-blue3/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT: TEXT */}
          <div className="animate-fade-in-up">
            <span className="text-orx-blue1 font-bold uppercase tracking-widest text-sm mb-4 block">
              About Us
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Orx Digital is a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orx-blue4 to-orx-blue1">
                growth-focused
              </span>{' '}
              digital marketing agency
            </h2>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Helping brands build visibility, generate qualified leads, and
                scale online. We combine strategy, creativity, and performance
                marketing to deliver measurable business outcomes.
              </p>
              <p>
                Our approach is simple — understand the business, design the
                right strategy, and execute with precision.
              </p>
            </div>
          </div>

          {/* RIGHT: IMAGE */}
          <div className="animate-fade-in-up relative flex justify-center">
            {/* Image Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-orx-blue1/30 to-orx-blue4/20 blur-3xl rounded-3xl" />

            {/* Image Wrapper */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/img2.png"
                alt="Orx Digital Growth Illustration"
                className="w-full max-w-md object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
