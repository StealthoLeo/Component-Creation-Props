import React from 'react';
import type { AlertBoxProps } from '../../types';

const alertStyles = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700',
};

export const AlertBox: React.FC<AlertBoxProps> = ({
    type = 'info',
    message,
    onClose,
    children,
}) => {
return (
    <div
        role="alert"
        className={`border-l-4 p-4 ${alertStyles[type]}`}
    >
        <div className="flex items-center justify-between">
        <p>{message}</p>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close alert"
            className="ml-4 text-gray-500 hover:text-gray-700">
            <span aria-hidden="true">&times;</span>
          </button>
        )}
      </div>

      {children}
    </div>
  );
};