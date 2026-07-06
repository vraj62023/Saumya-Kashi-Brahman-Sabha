import React from 'react';

const Textarea = ({ label, id, name, value, onChange, placeholder = '', required = false, error = '', rows = 4, className = '', ...props }) => {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-stone-700 mb-1">
          {label} {required && <span className="text-crimson">*</span>}
        </label>
      )}
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`w-full px-4 py-2.5 rounded-lg border-2 bg-white text-stone-800 transition-all duration-200 outline-none text-base resize-y
          ${error ? 'border-crimson focus:border-crimson focus:ring-1 focus:ring-crimson' : 'border-stone-200 focus:border-saffron focus:ring-1 focus:ring-saffron'}
        `}
        {...props}
      />
      {error && <span className="text-xs text-crimson mt-1 font-medium">{error}</span>}
    </div>
  );
};

export default Textarea;
