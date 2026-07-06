import React from 'react';
import { CalendarDays } from 'lucide-react';

const EmptyState = ({ message = 'कोई जानकारी उपलब्ध नहीं है (No records found)', icon: Icon = CalendarDays }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/60 rounded-xl border-2 border-dashed border-stone-200 text-center max-w-md mx-auto my-6">
      <div className="p-3.5 bg-saffron/10 rounded-full text-saffron mb-4">
        <Icon size={28} />
      </div>
      <p className="text-stone-700 font-serif font-medium text-base">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
