import React from 'react';

export const ConnectionBanner = () => {
  return (
    <div className="p-4 mb-6 rounded-lg bg-red-100 text-red-800 text-center">
      <strong>Connection lost – retrying…</strong>
    </div>
  );
};
