import React from 'react';
import { X } from 'lucide-react';

const ImageModal = ({ isOpen, imageUrl, description, onClose }) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-all duration-300">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-saffron p-2 bg-stone-900/50 rounded-full transition-colors cursor-pointer"
      >
        <X size={24} />
      </button>
      <div className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center">
        <img
          src={imageUrl}
          alt={description || 'Preview'}
          className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/10"
        />
        {description && (
          <p className="text-stone-300 text-center mt-4 text-sm md:text-base font-serif px-6 max-w-xl">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default ImageModal;
