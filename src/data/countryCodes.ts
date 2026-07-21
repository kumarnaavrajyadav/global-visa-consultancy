export interface CountryCode {
  code: string;
  iso: string;
  name: string;
}

export const countryCodes: CountryCode[] = [
  // Primary markets first
  { code: '+977', iso: 'NP', name: 'Nepal' },
  { code: '+91', iso: 'IN', name: 'India' },
  { code: '+1', iso: 'US', name: 'United States' },
  { code: '+1', iso: 'CA', name: 'Canada' },
  { code: '+44', iso: 'GB', name: 'United Kingdom' },
  { code: '+61', iso: 'AU', name: 'Australia' },
  { code: '+64', iso: 'NZ', name: 'New Zealand' },
  { code: '+971', iso: 'AE', name: 'United Arab Emirates' },
  { code: '+49', iso: 'DE', name: 'Germany' },
  
  // Alphabetical list of other major countries
  { code: '+54', iso: 'AR', name: 'Argentina' },
  { code: '+43', iso: 'AT', name: 'Austria' },
  { code: '+973', iso: 'BH', name: 'Bahrain' },
  { code: '+880', iso: 'BD', name: 'Bangladesh' },
  { code: '+32', iso: 'BE', name: 'Belgium' },
  { code: '+975', iso: 'BT', name: 'Bhutan' },
  { code: '+55', iso: 'BR', name: 'Brazil' },
  { code: '+56', iso: 'CL', name: 'Chile' },
  { code: '+86', iso: 'CN', name: 'China' },
  { code: '+57', iso: 'CO', name: 'Colombia' },
  { code: '+45', iso: 'DK', name: 'Denmark' },
  { code: '+20', iso: 'EG', name: 'Egypt' },
  { code: '+358', iso: 'FI', name: 'Finland' },
  { code: '+33', iso: 'FR', name: 'France' },
  { code: '+30', iso: 'GR', name: 'Greece' },
  { code: '+852', iso: 'HK', name: 'Hong Kong' },
  { code: '+62', iso: 'ID', name: 'Indonesia' },
  { code: '+353', iso: 'IE', name: 'Ireland' },
  { code: '+39', iso: 'IT', name: 'Italy' },
  { code: '+81', iso: 'JP', name: 'Japan' },
  { code: '+254', iso: 'KE', name: 'Kenya' },
  { code: '+965', iso: 'KW', name: 'Kuwait' },
  { code: '+60', iso: 'MY', name: 'Malaysia' },
  { code: '+960', iso: 'MV', name: 'Maldives' },
  { code: '+52', iso: 'MX', name: 'Mexico' },
  { code: '+31', iso: 'NL', name: 'Netherlands' },
  { code: '+234', iso: 'NG', name: 'Nigeria' },
  { code: '+47', iso: 'NO', name: 'Norway' },
  { code: '+968', iso: 'OM', name: 'Oman' },
  { code: '+92', iso: 'PK', name: 'Pakistan' },
  { code: '+51', iso: 'PE', name: 'Peru' },
  { code: '+63', iso: 'PH', name: 'Philippines' },
  { code: '+48', iso: 'PL', name: 'Poland' },
  { code: '+351', iso: 'PT', name: 'Portugal' },
  { code: '+974', iso: 'QA', name: 'Qatar' },
  { code: '+966', iso: 'SA', name: 'Saudi Arabia' },
  { code: '+65', iso: 'SG', name: 'Singapore' },
  { code: '+27', iso: 'ZA', name: 'South Africa' },
  { code: '+82', iso: 'KR', name: 'South Korea' },
  { code: '+34', iso: 'ES', name: 'Spain' },
  { code: '+94', iso: 'LK', name: 'Sri Lanka' },
  { code: '+46', iso: 'SE', name: 'Sweden' },
  { code: '+41', iso: 'CH', name: 'Switzerland' },
  { code: '+886', iso: 'TW', name: 'Taiwan' },
  { code: '+66', iso: 'TH', name: 'Thailand' },
  { code: '+90', iso: 'TR', name: 'Turkey' },
  { code: '+84', iso: 'VN', name: 'Vietnam' }
];

export function getFlagEmoji(countryIso: string): string {
  const codePoints = countryIso
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
