import React from 'react';

interface PharmawoodLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const PharmawoodLogo: React.FC<PharmawoodLogoProps> = ({ variant = 'dark', compact = false }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#243A40]';
  const subColor = variant === 'light' ? 'text-[#D5E4DF]/80' : 'text-[#647B80]';

  return (
    <div className="flex items-center gap-3 shrink-0 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill={variant === 'light' ? '#1E3A40' : '#2C5058'}
          stroke="#CBAA60"
          strokeWidth="1.25"
        />
        <path
          d="M18 8.5V27.5M10.5 18H25.5"
          stroke="#CBAA60"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18 11.5C21.8 11.5 24.5 14.2 24.5 18C20.7 18 18 15.3 18 11.5Z"
          fill="#D5E4DF"
          fillOpacity="0.9"
        />
        <path
          d="M18 24.5C14.2 24.5 11.5 21.8 11.5 18C15.3 18 18 20.7 18 24.5Z"
          fill="#CBAA60"
          fillOpacity="0.85"
        />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-[21px] font-semibold tracking-tight whitespace-nowrap ${textColor}`}
          >
            Pharmawood
          </span>
          <span className={`text-[10.5px] font-medium tracking-wide mt-0.5 whitespace-nowrap ${subColor}`}>
            B2B Pharmacy Network
          </span>
        </div>
      )}
    </div>
  );
};
