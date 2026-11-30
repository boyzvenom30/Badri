import React from 'react';
import { assetUrl } from '../utils/paths';

interface BrandLogoProps {
  size?: number;
  theme?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 104,
  theme = 'light',
  className = '',
}) => {
  const src =
    theme === 'dark'
      ? assetUrl('images/s-badri-logo-dark.png')
      : assetUrl('images/s-badri-logo.png');

  return (
    <img
      src={src}
      alt="The S Badri Medical Assist — Cure for Millions of People"
      width={size}
      height={size}
      className={`brand-logo-img ${className}`}
    />
  );
};
