import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-neutral-50 dark:bg-neutral-900">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-600 dark:border-primary-400"></div>
    </div>
  );
};

export default Loader;