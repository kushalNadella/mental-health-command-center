import React from 'react';

export const Card = ({ title, subtitle, children, className = '', headerAction }) => {
  return (
    <div className={`bg-[#131b2e] border border-slate-800/80 rounded-xl p-5 shadow-xl backdrop-blur-md ${className}`}>
      {(title || subtitle || headerAction) && (
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div>
            {title && <h3 className="text-lg font-semibold text-slate-100">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
};
