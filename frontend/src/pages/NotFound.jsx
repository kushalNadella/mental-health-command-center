import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <Card className="max-w-md w-full text-center p-8">
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl inline-flex text-red-400 mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-100">404 - Page Not Found</h2>
        <p className="text-xs text-slate-400 mt-2 mb-6">
          The requested console route does not exist or has not been configured in Sprint 1.
        </p>
        <Button variant="primary" onClick={() => navigate('/dashboard')} className="w-full">
          Return to Dashboard
        </Button>
      </Card>
    </div>
  );
};
