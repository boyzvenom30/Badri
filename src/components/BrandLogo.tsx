import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 104, className = '' }) => {
  return (
    <img
      src="/images/s-badri-logo.png"
      alt="The S Badri Medical Assist — Cure for Millions of People"
      width={size}
      height={size}
      className={`brand-logo-img ${className}`}
    />
  );
};
