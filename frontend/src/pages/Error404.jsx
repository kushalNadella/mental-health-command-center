import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';

export const Error404 = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <h1 className="text-4xl font-extrabold text-slate-100 font-mono">404</h1>
      <h2 className="text-xl font-bold text-slate-200">Page Not Found</h2>
      <p className="text-sm text-slate-400 max-w-md">
        The requested console route does not exist or has been moved within the Mental Health Command Center.
      </p>

      <div className="pt-2 flex gap-3">
        <Link to="/reports-dashboard">
          <Button variant="primary" className="flex items-center gap-2">
            <Home className="w-4 h-4" /> Return to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};
