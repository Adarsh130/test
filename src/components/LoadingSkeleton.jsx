import React from 'react';

const shimmer = 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent';

const LoadingSkeleton = () => {
  return (
    <div className="p-6 space-y-6">
      <style>{`@keyframes shimmer { 100% { transform: translateX(100%);} }`}</style>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={`card h-28 ${shimmer}`} />
        ))}
      </div>
      <div className={`card h-72 ${shimmer}`} />
      <div className={`card h-96 ${shimmer}`} />
    </div>
  );
};

export default LoadingSkeleton;


