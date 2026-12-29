import React from 'react';

/** Linha curta acima dos títulos, com o losango da logo. */
const Label: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`flex items-center gap-3 text-[15px] font-medium text-copper-light ${className}`}>
    <span className="diamond" aria-hidden="true" />
    {children}
  </p>
);

export default Label;
