import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 44 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
    >
      <defs>
        {/* Outer Ring Blue-to-Gold Gradient */}
        <linearGradient id="ringGrad" x1="50" y1="50" x2="450" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B2347" />
          <stop offset="60%" stopColor="#0B2347" />
          <stop offset="85%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#C5A059" />
        </linearGradient>

        {/* Gold Accent Gradient */}
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DFBA6B" />
          <stop offset="50%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#9E7D3B" />
        </linearGradient>

        {/* Subtle shadow for passport and badges */}
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.15" />
        </filter>
        <filter id="badgeShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Solid White Background Disk to preserve original brand colors on dark theme */}
      <circle cx="250" cy="250" r="242" fill="#FFFFFF" />

      {/* Outer elegant double ring */}
      <circle cx="250" cy="250" r="232" stroke="url(#ringGrad)" strokeWidth="8" />
      <circle cx="250" cy="250" r="222" stroke="#0B2347" strokeWidth="2" strokeOpacity="0.1" />

      {/* --- GLOBE SECTION --- */}
      <g id="globe">
        {/* Globe Base */}
        <circle cx="230" cy="175" r="110" fill="#FFFFFF" stroke="#0B2347" strokeWidth="1" />
        
        {/* Globe Grid lines (Latitude/Longitude) */}
        <path d="M120 175H340" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />
        <path d="M230 65V285" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />
        
        {/* Longitude Ellipses */}
        <ellipse cx="230" cy="175" rx="75" ry="110" fill="none" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />
        <ellipse cx="230" cy="175" rx="38" ry="110" fill="none" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />
        
        {/* Latitude Curves */}
        <path d="M135 125C170 140 290 140 325 125" fill="none" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />
        <path d="M135 225C170 210 290 210 325 225" fill="none" stroke="#0B2347" strokeWidth="1" strokeOpacity="0.15" />

        {/* Map Continents (Stylized detailed paths in brand navy blue) */}
        {/* North America */}
        <path
          d="M130 140C125 110 150 90 170 85C190 80 195 95 180 110C170 120 185 130 175 145C165 160 145 160 135 155C128 150 132 145 130 140Z"
          fill="#0B2347"
          fillOpacity="0.9"
        />
        {/* South America */}
        <path
          d="M170 160C180 155 190 165 195 180C200 195 190 215 180 235C175 245 170 250 165 245C160 240 163 220 160 205C158 190 160 175 170 160Z"
          fill="#0B2347"
          fillOpacity="0.9"
        />
        {/* Europe / Asia / Africa */}
        <path
          d="M230 90C250 85 285 90 295 105C305 115 310 130 290 140C275 148 280 160 270 170C260 180 255 190 245 200C235 210 220 205 215 195C210 185 220 175 225 160C230 145 215 130 220 115C222 105 225 95 230 90Z"
          fill="#0B2347"
          fillOpacity="0.9"
        />
        <path
          d="M260 190C275 180 290 195 300 210C305 220 300 235 285 240C275 242 270 230 265 220C260 210 255 200 260 190Z"
          fill="#0B2347"
          fillOpacity="0.9"
        />
      </g>

      {/* --- SWOOSH & AIRPLANE --- */}
      {/* Golden Swoosh representing travel trajectory */}
      <path
        d="M90 195C60 165 85 125 125 140C210 170 290 150 365 115"
        stroke="url(#goldGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Overlapping background swoosh for 3D effect */}
      <path
        d="M75 185C65 215 110 225 155 215C235 195 315 165 375 120"
        stroke="url(#goldGrad)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Navy Blue Airplane flying upwards to the right */}
      <g transform="translate(372, 115) rotate(-15)">
        <path
          d="M-22 -8 L2 0 L-22 8 L-17 2 L-30 4 L-26 0 L-30 -4 L-17 -2 Z"
          fill="#0B2347"
        />
        <path
          d="M-10 0 L-6 -22 L-11 -21 L-14 -1 Z"
          fill="#0B2347"
        />
        <path
          d="M-10 0 L-6 22 L-11 21 L-14 1 Z"
          fill="#0B2347"
        />
      </g>

      {/* --- PASSPORT SECTION --- */}
      {/* Navy Blue Passport Card */}
      <g filter="url(#shadow)">
        <rect
          x="305"
          y="160"
          width="82"
          height="115"
          rx="8"
          fill="#0B2347"
          stroke="url(#goldGrad)"
          strokeWidth="3"
        />
        
        {/* Passport Text */}
        <text
          x="346"
          y="182"
          fill="url(#goldGrad)"
          fontSize="11"
          fontWeight="bold"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="1"
          textAnchor="middle"
        >
          PASSPORT
        </text>

        {/* Passport Globe Symbol */}
        <circle cx="346" cy="216" r="18" stroke="url(#goldGrad)" strokeWidth="1.2" fill="none" />
        <ellipse cx="346" cy="216" rx="7" ry="18" stroke="url(#goldGrad)" strokeWidth="1" fill="none" />
        <line x1="328" y1="216" x2="364" y2="216" stroke="url(#goldGrad)" strokeWidth="1" />
        
        {/* Passport Bottom Details */}
        <rect x="338" y="244" width="16" height="10" rx="1" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" />
        <circle cx="346" cy="249" r="2.5" fill="url(#goldGrad)" />
      </g>

      {/* --- VERIFIED BADGE SECTION --- */}
      <g filter="url(#badgeShadow)">
        {/* Badge circle */}
        <circle cx="395" cy="250" r="30" fill="#FFFFFF" stroke="url(#goldGrad)" strokeWidth="4.5" />
        {/* Gold checkmark inside */}
        <path
          d="M382 250 L391 259 L409 241"
          stroke="url(#goldGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* --- BRAND NAME SECTION --- */}
      {/* Lower brand typography - "insta GLOBAL" */}
      <g id="insta_global_text">
        {/* "insta" in deep navy blue lowercase bold */}
        <text
          x="215"
          y="348"
          fill="#0B2347"
          fontSize="56"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-1.5"
          textAnchor="end"
        >
          insta
        </text>

        {/* "GLOBAL" in gold serif uppercase bold */}
        <text
          x="232"
          y="348"
          fill="url(#goldGrad)"
          fontSize="56"
          fontWeight="bold"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="0.5"
          textAnchor="start"
        >
          GLOBAL
        </text>
        
        {/* Mini custom Globe inside the "O" of GLOBAL */}
        {/* The 'O' is located roughly around x=318 in 'GLOBAL' text */}
        {/* Let's draw a tiny globe right over the 'O' letter to match the logo perfectly! */}
        <circle cx="320" cy="331" r="14" fill="#FFFFFF" stroke="url(#goldGrad)" strokeWidth="3" />
        <ellipse cx="320" cy="331" rx="5" ry="14" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" />
        <line x1="306" y1="331" x2="334" y2="331" stroke="url(#goldGrad)" strokeWidth="1.5" />
      </g>

      {/* — VISA SERVICE — */}
      <g id="visa_service_text">
        {/* Center Line Accent */}
        <line x1="110" y1="392" x2="160" y2="392" stroke="#0B2347" strokeWidth="2" strokeLinecap="round" />
        
        <text
          x="250"
          y="400"
          fill="#0B2347"
          fontSize="24"
          fontWeight="800"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="4"
          textAnchor="middle"
        >
          VISA SERVICE
        </text>

        <line x1="340" y1="392" x2="390" y2="392" stroke="#0B2347" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Three gold stars at the bottom */}
      <g id="stars" fill="url(#goldGrad)">
        {/* Left Star */}
        <path d="M210 422 L213 429 L220 430 L215 435 L216 442 L210 438 L204 442 L205 435 L200 430 L207 429 Z" />
        {/* Center Large Star */}
        <path d="M250 417 L254 426 L264 427 L257 434 L259 444 L250 439 L241 444 L243 434 L236 427 L246 426 Z" />
        {/* Right Star */}
        <path d="M290 422 L293 429 L300 430 L295 435 L296 442 L290 438 L284 442 L285 435 L280 430 L287 429 Z" />
      </g>
    </svg>
  );
}
