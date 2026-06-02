import React from 'react';

/**
 * Build-hash indicator. Shown in the corner of the UI so QA and playtesters
 * can verify which build is running without opening DevTools. Reads from
 * Vite's compile-time `__BUILD_ID__` constant (set in vite.config.ts).
 */
export const BuildBadge: React.FC = () => {
  const id = (typeof __BUILD_ID__ !== 'undefined' ? __BUILD_ID__ : 'dev') as string;
  const short = id.slice(0, 7);

  return (
    <div
      className="fixed bottom-1 right-2 z-50 pointer-events-none select-none"
      style={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: '9px',
        letterSpacing: '0.05em',
        color: 'rgba(148, 163, 184, 0.45)', // slate-400 at 45% opacity
      }}
      title={`Build ${id}`}
    >
      {short}
    </div>
  );
};
