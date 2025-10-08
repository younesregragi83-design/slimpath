import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="SlimPath Logo">
      <svg
        // Use em units to scale with font size
        className="h-[1.2em] w-[1.2em] text-wellness-green"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M14 26C9.58172 26 6 22.4183 6 18C6 13.5817 9.58172 10 14 10C18.4183 10 22 13.5817 22 18C22 20.1553 21.1856 22.112 19.9497 23.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M14.5 10V2C17.5 4 19 8 19 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="font-bold text-wellness-green">
        SlimPath
      </span>
    </div>
  );
};

export default Logo;
