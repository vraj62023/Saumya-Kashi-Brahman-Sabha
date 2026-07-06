import React from 'react';
import Button from './Button';

const ConfirmModal = ({ isOpen, title = 'क्या आप निश्चित हैं?', message, onConfirm, onCancel, confirmText = 'हाँ, हटाएं', cancelText = 'रद्द करें' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl border border-stone-200 max-w-md w-full p-6 transform transition-all duration-350">
        <h3 className="text-xl font-bold font-serif text-stone-800 mb-2">
          {title}
        </h3>
        <p className="text-stone-600 mb-6 text-sm">
          {message}
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel} className="py-2 text-sm">
            {cancelText}
          </Button>
          <Button variant="danger" onClick={onConfirm} className="py-2 text-sm">
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
