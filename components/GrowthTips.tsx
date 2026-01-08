import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SECTION_IDS } from '../constants';

const tips = [
  { id: "01", title: "Consistency Builds Trust", text: "Regular posting schedules increase brand reliability by 40%." },
  { id: "02", title: "Creative is King", text: "Ad performance is 70% dependent on the quality of your visual creative." },
  { id: "03", title: "Brand Equity", text: "Long-term branding lowers your CPA (Cost Per Acquisition) over time." },
];

export const GrowthTips: React.FC = () => {
  return (
    <section id={SECTION_IDS.TIPS} className="py-20 bg-black border-y border-gray-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <h2 className="text-4xl font-bold text-white max-w-lg">
                Essential <span className="text-orx-blue2">Growth Tips</span> For Your Business
            </h2>
            <div className="hidden md:block w-32 h-1 bg-gray-800 rounded-full mb-4">
                <div className="w-1/2 h-full bg-orx-blue1 rounded-full"></div>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {tips.map((tip) => (
                <div key={tip.id} className="group relative p-8 border-l border-gray-800 hover:border-orx-blue1 transition-all duration-300">
                    <div className="text-6xl font-bold text-gray-900 absolute top-4 right-4 z-0 group-hover:text-gray-800 transition-colors">
                        {tip.id}
                    </div>
                    <div className="relative z-10">
                        <ArrowUpRight className="text-orx-blue2 mb-6 w-8 h-8 group-hover:rotate-45 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orx-blue4 transition-colors">
                            {tip.title}
                        </h3>
                        <p className="text-gray-500 leading-relaxed">
                            {tip.text}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};