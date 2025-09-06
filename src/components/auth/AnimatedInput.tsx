import React, { useState } from 'react';

interface AnimatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = props.value && String(props.value).length > 0;

  return (
    <div className={`relative ${className}`}>
      <input
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={`
          w-full px-4 pt-6 pb-2 text-gray-900 dark:text-white bg-transparent border-2 rounded-lg transition-all duration-300
          ${error 
            ? 'border-red-500 focus:border-red-500' 
            : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
          }
          focus:outline-none peer
        `}
      />
      <label
        className={`
          absolute left-4 transition-all duration-300 pointer-events-none
          ${focused || hasValue
            ? 'top-2 text-xs text-blue-600 dark:text-blue-400'
            : 'top-4 text-base text-gray-500 dark:text-gray-400'
          }
        `}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1 text-sm text-red-500 animate-shake">{error}</p>
      )}
    </div>
  );
};