import React from 'react';
import { AlertCircle } from 'lucide-react';
import Button from './Button';

const ErrorState = ({ message = 'त्रुटि हुई। कृपया पुनः प्रयास करें (An error occurred. Please try again.)', onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-xl border-2 border-red-100 text-center max-w-md mx-auto my-6">
      <div className="p-3 bg-red-100 rounded-full text-crimson mb-4 animate-bounce">
        <AlertCircle size={28} />
      </div>
      <p className="text-stone-850 font-serif font-medium text-base mb-4">
        {message}
      </p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="py-2.5 px-5">
          पुनः प्रयास करें (Retry)
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
