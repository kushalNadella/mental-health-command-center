import React from 'react';

const variants = {
  primary: 'bg-[#2563EB] hover:bg-blue-700 text-white shadow-xs font-semibold border border-blue-600',
  secondary: 'bg-[#334155] hover:bg-slate-600 text-[#F8FAFC] border border-slate-600 shadow-xs font-semibold',
  success: 'bg-[#22C55E] hover:bg-emerald-600 text-white shadow-xs font-semibold border border-emerald-600',
  danger: 'bg-[#EF4444] hover:bg-red-600 text-white shadow-xs font-semibold border border-red-600',
  outline: 'bg-transparent hover:bg-slate-800 text-[#CBD5E1] border border-[#334155] font-medium',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-md',
  md: 'px-4 py-2 text-sm rounded-lg',
  lg: 'px-6 py-2.5 text-base rounded-lg',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
};
