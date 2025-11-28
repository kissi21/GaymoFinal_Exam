import React from 'react';

export default function Badge({ count }) {
  if (!count || count === 0) return null;

  return (
    <div className="badge">
      {count}
    </div>
  );
}
