import React from 'react';

export const Card = ({ title, subtitle, children, className = '', headerAction }) => {
  return (
    <div className={`bg-[#1E293B] border border-[#334155] rounded-xl p-5 shadow-sm hover:border-slate-600 transition-all duration-150 ${className}`}>
      {(title || subtitle || headerAction) && (
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#334155]">
          <div>
            {title && <h3 className="text-base font-bold text-[#F8FAFC]">{title}</h3>}
            {subtitle && <p className="text-xs text-[#CBD5E1] mt-0.5">{subtitle}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
};
