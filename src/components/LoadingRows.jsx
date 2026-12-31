import React from 'react';

export default function LoadingRows({ count = 3 }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="h-24 w-full animate-pulse rounded-3xl border bg-card/70"
        />
      ))}
    </div>
  );
}
