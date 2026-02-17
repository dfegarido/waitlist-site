import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className, ...props }) => {
  return (
    <div className="w-full space-y-2">
      {label && <label className="text-sm font-medium text-gray-300 ml-1">{label}</label>}
      <div className="relative group">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors">
            {icon}
          </div>
        )}
        <input
          className={cn(
            "w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm",
            icon ? "pl-10" : "",
            error ? "border-red-500 focus:ring-red-500" : "",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400 ml-1 animate-pulse">{error}</p>}
    </div>
  );
};
