import React from 'react';

export const Loader = ({ message = 'Loading system components...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-3">
      <div className="relative flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute w-6 h-6 border-4 border-teal-500/20 border-b-teal-500 rounded-full animate-spin [animation-direction:reverse]"></div>
      </div>
      {message && <p className="text-xs text-slate-400 font-medium tracking-wide animate-pulse">{message}</p>}
    </div>
  );
};
