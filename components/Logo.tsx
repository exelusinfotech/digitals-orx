import React from 'react';
import { COLORS } from '../constants';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12" }) => {
  return (
    <img
      src="/logo orx.png"
      alt="Orx Digital Marketing Logo"
      className={className}
    />
  );
};