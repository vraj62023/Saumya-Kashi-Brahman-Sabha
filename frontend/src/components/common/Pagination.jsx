import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';

const Pagination = ({ currentPage, totalPages, onPageChange, className = '' }) => {
  if (totalPages <= 1) return null;

  return (
    <div className={`flex items-center justify-center gap-2 mt-6 ${className}`}>
      <Button
        variant="secondary"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg flex items-center justify-center cursor-pointer"
      >
        <ChevronLeft size={18} />
      </Button>
      <span className="text-stone-700 font-semibold text-sm px-4 font-sans">
        Page <span className="text-saffron font-bold">{currentPage}</span> of {totalPages}
      </span>
      <Button
        variant="secondary"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg flex items-center justify-center cursor-pointer"
      >
        <ChevronRight size={18} />
      </Button>
    </div>
  );
};

export default Pagination;
