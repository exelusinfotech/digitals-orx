import React from 'react';
import { Hero } from './Hero';
import { AboutUs } from './AboutUs';
import { WhatWeDo } from './WhatWeDo';
import { GrowthTips } from './GrowthTips';

export const HeroPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <AboutUs />
      <WhatWeDo />
      <GrowthTips />
    </div>
  );
};
