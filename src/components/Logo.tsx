import React from 'react';
import logoImg from '../assets/logo.jpg';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 44 }: LogoProps) {
  return (
    <img
      src={logoImg}
      alt="insta GLOBAL Visa Service Logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 select-none rounded-full object-cover border border-brand-blue/10 bg-white ${className}`}
    />
  );
}
